const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegister(req) {
  const {
    name,
    email,
    password
  } = req.body ?? {};

  const errors = [];

  if (
    typeof name !== "string" ||
    name.trim().length < 2 ||
    name.trim().length > 100
  ) {
    errors.push({
      field: "name",
      message: "Name must contain 2–100 characters"
    });
  }

  if (
    typeof email !== "string" ||
    email.length > 254 ||
    !EMAIL_REGEX.test(email.trim())
  ) {
    errors.push({
      field: "email",
      message: "Enter a valid email address"
    });
  }

  if (
    typeof password !== "string" ||
    password.length < 8 ||
    password.length > 128
  ) {
    errors.push({
      field: "password",
      message: "Password must contain 8–128 characters"
    });
  }

  return errors;
}

export function validateLogin(req) {
  const { email, password } = req.body ?? {};

  const errors = [];

  if (
    typeof email !== "string" ||
    email.length > 254 ||
    !EMAIL_REGEX.test(email.trim())
  ) {
    errors.push({
      field: "email",
      message: "Enter a valid email address"
    });
  }

  if (
    typeof password !== "string" ||
    !password ||
    password.length > 128
  ) {
    errors.push({
      field: "password",
      message: "Enter your password"
    });
  }

  return errors;
}