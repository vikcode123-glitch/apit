import { useState } from "react";

import type { FormEvent } from "react";

import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import type { AppDispatch } from "../app/store";
import type { ApiError } from "../types/api";

import AuthLayout from
  "../components/templates/AuthLayout";

import {
  useLoginMutation
} from "../features/auth/authApi";

import {
  setCredentials
} from "../features/auth/authSlice";

import {
  addToast
} from "../middleware/apiErrorMiddleware";

import { tokenHelper } from "../utils/token";

export default function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const [login, { isLoading }] =
    useLoginMutation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [error, setError] = useState("");

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError("");

    try {
      const response = await login({
        email,
        password
      }).unwrap();

      const { user, token } = response.data;

      tokenHelper.set(token);

      dispatch(
        setCredentials({ user, token })
      );

      dispatch(
        addToast({
          id: crypto.randomUUID(),
          message: "Login successful",
          type: "success"
        })
      );

      navigate("/dashboard", {
        replace: true
      });

    } catch (err) {
      const apiError = err as {
        data?: ApiError;
      };

      setError(
        apiError.data?.message ||
        "Could not sign in. Please try again."
      );
    }
  }

  return (
    <AuthLayout>

      <h2>Welcome back</h2>

      <p className="auth-subtitle">
        Sign in to your ApproveIt account.
      </p>

      {error && (
        <div
          className="auth-error"
          role="alert"
        >
          {error}
        </div>
      )}

      <form
        className="auth-form"
        onSubmit={handleSubmit}
      >
        <div className="auth-field">
          <label htmlFor="login-email">
            Email address
          </label>

          <input
            id="login-email"
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            autoComplete="email"
            maxLength={254}
            required
          />
        </div>

        <div className="auth-field">
          <label htmlFor="login-password">
            Password
          </label>

          <div className="password-input">
            <input
              id="login-password"
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Enter your password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              autoComplete="current-password"
              maxLength={128}
              required
            />

            <button
              type="button"
              aria-pressed={showPassword}
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <button
          className="auth-submit"
          type="submit"
          disabled={isLoading}
        >
          {isLoading && (
            <span
              className="auth-spinner"
              aria-hidden="true"
            />
          )}

          {isLoading
            ? "Signing in..."
            : "Sign in"}
        </button>

      </form>

      <p className="auth-footer">
        New to ApproveIt?{" "}
        <Link to="/register">
          Create account
        </Link>
      </p>

    </AuthLayout>
  );
}