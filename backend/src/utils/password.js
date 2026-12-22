import {
  randomBytes,
  scrypt,
  timingSafeEqual
} from "node:crypto";

import { promisify } from "node:util";

const scryptAsync = promisify(scrypt);

const KEY_LENGTH = 64;

const OPTIONS = {
  N: 131072,
  r: 8,
  p: 1,
  maxmem: 256 * 1024 * 1024
};

export async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");

  const derivedKey = await scryptAsync(
    password,
    salt,
    KEY_LENGTH,
    OPTIONS
  );

  return `${salt}:${derivedKey.toString("hex")}`;
}

export async function verifyPassword(
  password,
  storedPassword
) {
  if (typeof storedPassword !== "string") {
    return false;
  }

  const parts = storedPassword.split(":");

  if (parts.length !== 2) {
    return false;
  }

  const [salt, hash] = parts;

  if (
    !/^[a-f0-9]{32}$/i.test(salt) ||
    !/^[a-f0-9]{128}$/i.test(hash)
  ) {
    return false;
  }

  const storedKey = Buffer.from(hash, "hex");

  const derivedKey = await scryptAsync(
    password,
    salt,
    KEY_LENGTH,
    OPTIONS
  );

  return timingSafeEqual(
    storedKey,
    derivedKey
  );
}