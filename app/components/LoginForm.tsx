"use client";

import { useState, ChangeEvent } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm () {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = () => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    if (user.email === form.email && user.password === form.password) {
      sessionStorage.setItem("isLoggedIn", "true");
      document.cookie = "auth=true; path=/";
      alert("Login Successful");
      router.push("/dashboard");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-blue-200 to-blue-50 px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="mb-6 text-center text-2xl font-semibold text-gray-800">
          Login
        </h2>

        {/* Email */}
        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          className="mb-4 w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />

        {/* Password */}
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="mb-6 w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />

        {/* Button */}
        <button
          onClick={handleLogin}
          className="w-full rounded-full bg-blue-600 py-3 text-white font-medium transition hover:bg-blue-700"
        >
          Login
        </button>

        {/* Signup link */}
        <p
          className="mt-4 cursor-pointer text-center text-sm text-blue-600 hover:underline"
          onClick={() => router.push("/signup")}
        >
          Create new account
        </p>
      </div>
    </div>
  );
}
