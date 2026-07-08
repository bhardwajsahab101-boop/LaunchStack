import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    // Do not throw at import time; allow local JSON fallback.
    console.warn(
        "[mongodb] Missing MONGODB_URI env var. Booking storage will fall back to data/bookings.json."
    );
}

declare global {
    var __mongooseConn: {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose> | null;
    } | undefined;
}


globalThis.__mongooseConn = globalThis.__mongooseConn ?? { conn: null, promise: null };

export async function connectToMongo(): Promise<typeof mongoose> {
    if (!MONGODB_URI) {
        throw new Error("MONGODB_URI is not set");
    }

    if (globalThis.__mongooseConn!.conn) return globalThis.__mongooseConn!.conn!;
    if (globalThis.__mongooseConn!.promise) return globalThis.__mongooseConn!.promise!;

    const promise = mongoose
        .connect(MONGODB_URI, {
            // mongoose v9 uses unified topology; these options are harmless and keep intent clear
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } as any)
        .then((m) => m);

    globalThis.__mongooseConn!.promise = promise;
    const conn = await promise;
    globalThis.__mongooseConn!.conn = conn;
    globalThis.__mongooseConn!.promise = null;
    return conn;
}

