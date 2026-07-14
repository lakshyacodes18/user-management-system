/**
 * Validates the request body when creating a new user.
 * Collects ALL validation issues (rather than stopping at the first one)
 * so the client can surface every problem to the user at once.
 */
export const validateUser = (req, res, next) => {
  const { name, email, age, city } = req.body ?? {};
  const errors = [];

  // ---- Name ----
  if (name === undefined || name === null || String(name).trim() === "") {
    errors.push("Name is required.");
  } else if (String(name).trim().length < 3) {
    errors.push("Name must be at least 3 characters long.");
  }

  // ---- Email ----
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === undefined || email === null || String(email).trim() === "") {
    errors.push("Email is required.");
  } else if (!emailRegex.test(String(email).trim())) {
    errors.push("Email must be a valid email address.");
  }

  // ---- Age ----
  if (age === undefined || age === null || String(age).trim() === "") {
    errors.push("Age is required.");
  } else {
    const numericAge = Number(age);
    if (Number.isNaN(numericAge) || !Number.isInteger(numericAge)) {
      errors.push("Age must be a whole number.");
    } else if (numericAge < 18 || numericAge > 80) {
      errors.push("Age must be between 18 and 80.");
    }
  }

  // ---- City ----
  if (city === undefined || city === null || String(city).trim() === "") {
    errors.push("City is required.");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation Failed",
      errors,
    });
  }

  // Normalize values onto req.body for the controller to use
  req.body.name = String(name).trim();
  req.body.email = String(email).trim().toLowerCase();
  req.body.age = Number(age);
  req.body.city = String(city).trim();

  next();
};
