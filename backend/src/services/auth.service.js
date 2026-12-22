import { User } from "../models/user.model.js";
import { ROLES } from "../constants/roles.js";

import {
  hashPassword,
  verifyPassword
} from "../utils/password.js";

import { generateToken } from "../utils/jwt.js";
import { ApiError } from "../utils/ApiError.js";

export function publicUser(user) {
  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
    department: user.department,
    reportingManager: user.reportingManager,
    isActive: user.isActive
  };
}

export async function registerUser(data) {
  const email = data.email.trim().toLowerCase();

  const existingUser = await User.findOne({
    email
  });

  if (existingUser) {
    throw new ApiError(
      409,
      "An account with this email already exists"
    );
  }

  const password = await hashPassword(
    data.password
  );

  const user = await User.create({
    name: data.name.trim(),
    email,
    password,
    role: ROLES.EMPLOYEE
  });

  return publicUser(user);
}

export async function loginUser(data) {
  const email = data.email.trim().toLowerCase();

  const user = await User.findOne({
    email
  }).select("+password");

  if (!user) {
    // Perform comparable hashing work to reduce
    // obvious account-existence timing differences.
    await hashPassword(data.password);

    throw new ApiError(
      401,
      "Invalid email or password"
    );
  }

  const isValid = await verifyPassword(
    data.password,
    user.password
  );

  if (!isValid || !user.isActive) {
    throw new ApiError(
      401,
      "Invalid email or password"
    );
  }

  const token = generateToken(user);

  return {
    user: publicUser(user),
    token
  };
}

export async function getCurrentUser(userId) {
  const user = await User.findById(userId);

  if (!user || !user.isActive) {
    throw new ApiError(
      401,
      "Account unavailable"
    );
  }

  return publicUser(user);
}