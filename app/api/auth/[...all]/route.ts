import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

// BetterAuth catch-all route: handles /api/auth/*
// (sign-in, sign-up, sign-out, session, social callback, jwks, …)
const handlers = toNextJsHandler(auth.handler);

export const GET = handlers.GET;
export const POST = handlers.POST;
