import { useState } from "react";

import type { FormEvent } from "react";

import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import type { AppDispatch } from "../app/store";
import type { ApiError } from "../types/api";

import AuthLayout from
  "../components/templates/AuthLayout";

import {
  useRegisterMutation
} from "../features/auth/authApi";

import {
  addToast
} from "../middleware/apiErrorMiddleware";

export default function RegisterPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const [register, { isLoading }] =
    useRegisterMutation();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");

  const [fieldErrors, setFieldErrors] =
    useState<Record<string, string>>({});

  const [showPassword, setShowPassword] =
    useState(false);

  function updateField(
    field: keyof typeof form,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value
    }));

    setFieldErrors((previous) => ({
      ...previous,
      [field]: ""
    }));
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");
    setFieldErrors({});

    if (form.password !== form.confirmPassword) {
      setFieldErrors({
        confirmPassword: "Passwords do not match"
      });

      document
        .getElementById("register-confirmPassword")
        ?.focus();

      return;
    }

    try {
      await register({
        name: form.name,
        email: form.email,
        password: form.password
      }).unwrap();

      dispatch(
        addToast({
          id: crypto.randomUUID(),
          message: "Account created. Please sign in.",
          type: "success"
        })
      );

      navigate("/login", {
        replace: true
      });

    } catch (err) {
      const apiError = err as {
        data?: ApiError;
      };

      setError(
        apiError.data?.message ||
        "Could not create your account."
      );

      const errors: Record<string, string> = {};

      apiError.data?.errors?.forEach((item) => {
        errors[item.field] = item.message;
      });

      setFieldErrors(errors);

      const firstField = Object.keys(errors)[0];

      if (firstField) {
        document
          .getElementById(`register-${firstField}`)
          ?.focus();
      }
    }
  }

  const fields = [
    {
      name: "name",
      label: "Full name",
      type: "text",
      placeholder: "Alex Smith",
      autoComplete: "name",
      minLength: 2,
      maxLength: 100
    },
    {
      name: "email",
      label: "Email address",
      type: "email",
      placeholder: "you@company.com",
      autoComplete: "email",
      maxLength: 254
    },
    {
      name: "password",
      label: "Password",
      type: showPassword ? "text" : "password",
      placeholder: "At least 8 characters",
      autoComplete: "new-password",
      minLength: 8,
      maxLength: 128
    },
    {
      name: "confirmPassword",
      label: "Confirm password",
      type: showPassword ? "text" : "password",
      placeholder: "Re-enter your password",
      autoComplete: "new-password",
      minLength: 8,
      maxLength: 128
    }
  ] as const;

  return (
    <AuthLayout>

      <h2>Create your account</h2>

      <p className="auth-subtitle">
        Get started with ApproveIt.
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

        {fields.map((field) => (
          <div
            className="auth-field"
            key={field.name}
          >
            <label
              htmlFor={`register-${field.name}`}
            >
              {field.label}
            </label>

            <input
              id={`register-${field.name}`}
              type={field.type}
              placeholder={field.placeholder}
              autoComplete={field.autoComplete}
              minLength={
                "minLength" in field
                  ? field.minLength
                  : undefined
              }
              maxLength={field.maxLength}
              value={form[field.name]}
              onChange={(e) =>
                updateField(
                  field.name,
                  e.target.value
                )
              }
              aria-invalid={
                Boolean(fieldErrors[field.name])
              }
              aria-describedby={
                fieldErrors[field.name]
                  ? `error-${field.name}`
                  : undefined
              }
              required
            />

            {fieldErrors[field.name] && (
              <small
                className="field-error"
                id={`error-${field.name}`}
              >
                {fieldErrors[field.name]}
              </small>
            )}
          </div>
        ))}

        <label className="auth-checkbox">
          <input
            type="checkbox"
            checked={showPassword}
            onChange={(e) =>
              setShowPassword(e.target.checked)
            }
          />
          Show passwords
        </label>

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
            ? "Creating account..."
            : "Create account"}
        </button>

      </form>

      <p className="auth-footer">
        Already have an account?{" "}
        <Link to="/login">Sign in</Link>
      </p>

    </AuthLayout>
  );
}