import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, "..", "data", "users.json");

/**
 * Reads all users from the JSON "database" file.
 * Returns an empty array if the file is missing or empty.
 */
export const readUsers = async () => {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return raw.trim() ? JSON.parse(raw) : [];
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
};

/**
 * Persists the full users array back to the JSON file.
 */
export const writeUsers = async (users) => {
  await fs.writeFile(DATA_FILE, JSON.stringify(users, null, 2), "utf-8");
};
