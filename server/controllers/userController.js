import { readUsers, writeUsers } from "../utils/userStore.js";
import { generateId } from "../utils/generateId.js";
import { sendSuccess, sendError } from "../utils/response.js";

/**
 * GET /users
 * Returns the full list of users, optionally filtered/sorted via query params:
 *   ?search=<name substring>   -> case-insensitive name filter
 *   ?sort=asc | desc           -> alphabetical sort by name
 */
export const getUsers = async (req, res, next) => {
  try {
    let users = await readUsers();
    const { search, sort } = req.query;

    if (search && String(search).trim() !== "") {
      const term = String(search).trim().toLowerCase();
      users = users.filter((user) => user.name.toLowerCase().includes(term));
    }

    if (sort === "asc") {
      users = [...users].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "desc") {
      users = [...users].sort((a, b) => b.name.localeCompare(a.name));
    }

    return sendSuccess(res, {
      statusCode: 200,
      message: "Users fetched successfully",
      data: { users, count: users.length },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /users
 * Creates a new user from the validated req.body and persists it.
 * Assumes validateUser middleware has already run and sanitized the input.
 */
export const createUser = async (req, res, next) => {
  try {
    const { name, email, age, city } = req.body;

    const users = await readUsers();

    const emailExists = users.some((user) => user.email === email);
    if (emailExists) {
      return sendError(res, {
        statusCode: 400,
        message: "Validation Failed",
        errors: ["A user with this email already exists."],
      });
    }

    const newUser = {
      id: generateId(),
      name,
      email,
      age,
      city,
    };

    users.push(newUser);
    await writeUsers(users);

    return sendSuccess(res, {
      statusCode: 201,
      message: "User created successfully",
      data: newUser,
    });
  } catch (error) {
    next(error);
  }
};
