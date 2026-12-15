"use client";

import { useCallback, useEffect, useMemo, useSyncExternalStore } from "react";
import { toast } from "sonner";
import { ApiError, apiGetAuth, apiPost } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

/**
 * Shared client-side wishlist store.
 *
 * Every heart on the app (studio cards, explore grid, details gallery)
 * subscribes to this single module-level store, so `GET /api/wishlist/:email`
 * is fetched once per signed-in account instead of once per card, and a
 * toggle from any surface instantly updates every other heart.
 */
const EMPTY_SET: ReadonlySet<string> = new Set();

interface WishlistState {
  /** Account the current snapshot belongs to — `null` while logged out. */
  email: string | null;
  /** Saved studio ids for {@link WishlistState.email}. */
  ids: ReadonlySet<string>;
  /** Ids with an in-flight toggle (guards double-clicks). */
  pending: ReadonlySet<string>;
}

const initialState: WishlistState = {
  email: null,
  ids: EMPTY_SET,
  pending: EMPTY_SET,
};

let state: WishlistState = initialState;
const listeners = new Set<() => void>();

/**
 * Bumped on every state change. An in-flight `load()` records the revision
 * it started at and discards its (potentially stale) result if any toggle
 * landed while it was in the air — otherwise the initial fetch resolving
 * *after* a quick heart click would wipe the optimistic save.
 */
let revision = 0;

function emit(patch: Partial<WishlistState>): void {
  revision += 1;
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Cached snapshot — identity only changes via {@link emit}. */
function getSnapshot(): WishlistState {
  return state;
}

/** SSR/hydration snapshot: logged out and empty (matches the first client render). */
function getServerSnapshot(): WishlistState {
  return initialState;
}

async function load(email: string): Promise<void> {
  const revAtStart = revision;
  try {
    const raw = await apiGetAuth<unknown>(
      `/api/wishlist/${encodeURIComponent(email)}`
    );
    // Account switched or a toggle landed mid-flight → this result is stale.
    if (state.email !== email || revision !== revAtStart) return;
    const ids = Array.isArray(raw)
      ? raw.filter((id): id is string => typeof id === "string")
      : [];
    emit({ ids: new Set(ids) });
  } catch {
    if (state.email !== email || revision !== revAtStart) return;
    // Hearts simply render as unsaved; a failed *toggle* surfaces its own toast.
    emit({ ids: EMPTY_SET });
  }
}

/** Re-syncs the store whenever the signed-in account changes. */
function syncSession(email: string | null): void {
  if (email === state.email) return;
  emit({ email, ids: EMPTY_SET, pending: EMPTY_SET });
  if (email) void load(email);
}

/** Calls `POST /api/wishlist/toggle` with an optimistic flip + rollback. */
async function toggleWishlist(
  email: string | null,
  studioId: string
): Promise<void> {
  if (!email) {
    toast.error("Please log in to save studios", {
      description: "Sign in to heart studios and build your wishlist.",
    });
    return;
  }
  if (state.pending.has(studioId)) return;

  const before = state.ids;
  const optimistic = new Set(before);
  const willSave = !optimistic.has(studioId);
  if (willSave) optimistic.add(studioId);
  else optimistic.delete(studioId);

  emit({
    ids: optimistic,
    pending: new Set(state.pending).add(studioId),
  });

  try {
    const result = await apiPost<{ saved?: boolean; message?: string }>(
      "/api/wishlist/toggle",
      { userEmail: email, studioId }
    );
    // Server response is authoritative (covers races with other tabs).
    const confirmed = new Set(state.ids);
    if (result.saved) confirmed.add(studioId);
    else confirmed.delete(studioId);

    const message =
      result.message ??
      (result.saved ? "Saved to wishlist." : "Removed from saved studios.");
    if (result.saved) toast.success(message);
    else toast(message);
    emit({ ids: confirmed });
  } catch (error) {
    emit({ ids: before }); // roll back the optimistic flip
    toast.error("Couldn't update your wishlist", {
      description:
        error instanceof ApiError ? error.message : "Please try again.",
    });
  } finally {
    const stillPending = new Set(state.pending);
    stillPending.delete(studioId);
    emit({ pending: stillPending });
  }
}

export interface WishlistApi {
  /** Whether the signed-in account has saved this studio. */
  isSaved: (studioId: string) => boolean;
  /** Whether a toggle for this studio is currently in flight. */
  isPending: (studioId: string) => boolean;
  /** Toggles the heart — prompts logged-out visitors to sign in. */
  toggle: (studioId: string) => void;
}

/**
 * Subscribes a component to the shared wishlist.
 *
 * Fetches `GET /api/wishlist/:email` once per signed-in session; logged-out
 * visitors always see unsaved hearts and get a login prompt on click.
 */
export function useWishlist(): WishlistApi {
  const { data: session } = useSession();
  const email = session?.user?.email ?? null;
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    syncSession(email);
  }, [email]);

  const toggle = useCallback(
    (studioId: string) => {
      void toggleWishlist(email, studioId);
    },
    [email]
  );

  return useMemo(
    () => ({
      isSaved: (studioId: string) => snapshot.ids.has(studioId),
      isPending: (studioId: string) => snapshot.pending.has(studioId),
      toggle,
    }),
    [snapshot, toggle]
  );
}
