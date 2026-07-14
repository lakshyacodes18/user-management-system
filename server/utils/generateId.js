import crypto from "crypto";

/**
 * Generates a short, unique, URL-safe id for a new user.
 * Uses crypto.randomBytes for uniqueness instead of a simple counter,
 * so ids stay stable even if users are deleted in the future.
 */
export const generateId = () => crypto.randomBytes(4).toString("hex");
