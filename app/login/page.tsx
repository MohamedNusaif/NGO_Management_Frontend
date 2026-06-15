"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login, signup } from "../services/authService";

type AuthMode = "login" | "signup";

export default function AuthPage() {
  const router = useRouter();

  const [mode, setMode] = useState<AuthMode>("login");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [role, setRole] =
    useState("Admin");

  const [showPassword, setShowPassword] =
    useState(false);

  const [isLoading, setIsLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const toggleMode = () => {
    setMode(
      mode === "login"
        ? "signup"
        : "login"
    );

    setError("");
    setSuccess("");

    setFullName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setRole("Admin");
  };

  const validateForm = () => {
    if (!email || !password) {
      setError(
        "Please fill in all required fields"
      );
      return false;
    }

    if (mode === "signup") {
      if (!fullName) {
        setError(
          "Please enter your full name"
        );
        return false;
      }

      if (
        password !== confirmPassword
      ) {
        setError(
          "Passwords do not match"
        );
        return false;
      }

      if (password.length < 6) {
        setError(
          "Password must be at least 6 characters"
        );
        return false;
      }
    }

    return true;
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      if (mode === "login") {
        const response =
          await login({
            email,
            password,
          });

        localStorage.setItem(
          "token",
          response.token
        );

        localStorage.setItem(
          "user",
          JSON.stringify(
            response.user ?? null
          )
        );

        setSuccess(
          "Login successful!"
        );

        setTimeout(() => {
          router.push(
            "/dashboard"
          );
        }, 1500);
      } else {
        await signup({
          full_name: fullName,
          email,
          password,
          role,
        });

        setSuccess(
          "Account created successfully!"
        );

        setTimeout(() => {
          setMode("login");

          setSuccess("");

          setPassword("");
          setConfirmPassword("");
        }, 1500);
      }
    } catch (err: any) {
      setError(
        err?.response?.data
          ?.message ||
          err.message ||
          `${
            mode === "login"
              ? "Login"
              : "Signup"
          } failed`
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-4">

      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">

        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold mb-2">
            {mode === "login"
              ? "Welcome Back"
              : "Create Account"}
          </h1>

          <p className="text-gray-600">
            {mode === "login"
              ? "Login to your NGO Admin account"
              : "Create a new account"}
          </p>
        </div>

        {/* Toggle Buttons */}

        <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-lg">

          <button
            type="button"
            onClick={() =>
              setMode("login")
            }
            className={`flex-1 py-2 rounded-md font-medium ${
              mode === "login"
                ? "bg-green-600 text-white"
                : "text-gray-600"
            }`}
          >
            Login
          </button>

          <button
            type="button"
            onClick={() =>
              setMode("signup")
            }
            className={`flex-1 py-2 rounded-md font-medium ${
              mode === "signup"
                ? "bg-green-600 text-white"
                : "text-gray-600"
            }`}
          >
            Sign Up
          </button>

        </div>

        {/* Error Message */}

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg">
            ❌ {error}
          </div>
        )}

        {/* Success Message */}

        {success && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-600 rounded-lg">
            ✅ {success}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {mode === "signup" && (
            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) =>
                setFullName(
                  e.target.value
                )
              }
              className="w-full border p-3 rounded-lg mb-4"
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            className="w-full border p-3 rounded-lg mb-4"
          />

          <div className="relative mb-4">
            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              className="w-full border p-3 rounded-lg pr-12"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              className="absolute right-3 top-3"
            >
              {showPassword
                ? "👁️"
                : "🙈"}
            </button>
          </div>

          {mode === "signup" && (
            <>
              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Confirm Password"
                value={
                  confirmPassword
                }
                onChange={(e) =>
                  setConfirmPassword(
                    e.target.value
                  )
                }
                className="w-full border p-3 rounded-lg mb-4"
              />

              <select
                value={role}
                onChange={(e) =>
                  setRole(
                    e.target.value
                  )
                }
                className="w-full border p-3 rounded-lg mb-4"
              >
                <option value="ngo_admin">
                  Admin
                </option>

                <option value="volunteer">
                Staff
                </option>
              </select>
            </>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50"
          >
            {isLoading
              ? mode === "login"
                ? "Logging in..."
                : "Creating account..."
              : mode === "login"
              ? "Login"
              : "Sign Up"}
          </button>

        </form>

        <div className="mt-6 text-center">

          {mode === "login" ? (
            <p>
              Don't have an
              account?{" "}
              <button
                onClick={
                  toggleMode
                }
                className="text-green-600 font-semibold"
              >
                Sign Up
              </button>
            </p>
          ) : (
            <p>
              Already have an
              account?{" "}
              <button
                onClick={
                  toggleMode
                }
                className="text-green-600 font-semibold"
              >
                Login
              </button>
            </p>
          )}

        </div>

      </div>
    </div>
  );
}