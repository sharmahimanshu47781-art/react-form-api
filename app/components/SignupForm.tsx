"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupForm() {
  const router = useRouter();

  const [form, setForm] = useState({
    username: "",
    age: "",
    email: "",
    password: "",
    confirmPassword: "",
    gender: "",
    country: "",
    state: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSignup = () => {
    const {
      username,
      age,
      email,
      password,
      confirmPassword,
      gender,
      country,
      state,
    } = form;

    if (
      !username ||
      !age ||
      !email ||
      !password ||
      !confirmPassword ||
      !gender ||
      !country ||
      !state
    ) {
      alert("Please fill all details");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    // single user store

    localStorage.setItem("user", JSON.stringify(form));
    alert("Registered Successfully");
    router.push("/login");


    // multiple user store

    // const users = JSON.parse(localStorage.getItem("users") || "[]");

    // const exists = users.find((u: any) => u.email === form.email);
    // if (exists) {
    //   alert("User already exists");
    //   return;
    // }

    // users.push(form);
    // localStorage.setItem("users", JSON.stringify(users));

    // alert("Registered Successfully");
    // router.push("/login");
  };

  return (
    <div className="flex min-h-screen items-center justify-center  px-4">
      <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-md">
        <h2 className="mb-5 text-center text-xl font-semibold">
          Create Account
        </h2>

        {/* Username */}
        <label htmlFor="username" className="block text-sm mb-1">
          Username
        </label>
        <input
          id="username"
          name="username"
          onChange={handleChange}
          className="mb-3 w-full rounded-md border px-3 py-2 focus:border-blue-500 outline-none"
        />

        {/* Email */}
        <label htmlFor="email" className="block text-sm mb-1">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          onChange={handleChange}
          className="mb-3 w-full rounded-md border px-3 py-2 focus:border-blue-500 outline-none"
        />

        {/* Password */}
        <label htmlFor="password" className="block text-sm mb-1">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          onChange={handleChange}
          className="mb-3 w-full rounded-md border px-3 py-2 focus:border-blue-500 outline-none"
        />

        {/* Confirm Password */}
        <label htmlFor="confirmPassword" className="block text-sm mb-1">
          Confirm Password
        </label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          onChange={handleChange}
          className="mb-4 w-full rounded-md border px-3 py-2 focus:border-blue-500 outline-none"
        />

        {/* Gender */}
        <label className="block text-sm mb-1">Gender</label>
        <div className="mb-4 flex gap-3">
          <button
            type="button"
            onClick={() => setForm({ ...form, gender: "male" })}
            className={`flex-1 rounded-md border py-2 ${
              form.gender === "male" ? "bg-blue-500 text-white" : "bg-white"
            }`}
          >
            Male
          </button>
          <button
            type="button"
            onClick={() => setForm({ ...form, gender: "female" })}
            className={`flex-1 rounded-md border py-2 ${
              form.gender === "female" ? "bg-blue-500 text-white" : "bg-white"
            }`}
          >
            Female
          </button>
        </div>

        {/* Age */}
        <label htmlFor="age" className="block text-sm mb-1">
          Age
        </label>
        <select
          id="age"
          name="age"
          onChange={handleChange}
          className="mb-3 w-full rounded-md border px-3 py-2 focus:border-blue-500 outline-none"
        >
          <option value="">Select age</option>
          {Array.from({ length: 50 }, (_, i) => (
            <option key={i} value={i + 18}>
              {i + 18}
            </option>
          ))}
        </select>

        {/* Country */}
        <label htmlFor="country" className="block text-sm mb-1">
          Country
        </label>
        <input
          id="country"
          name="country"
          onChange={handleChange}
          className="mb-3 w-full rounded-md border px-3 py-2 focus:border-blue-500 outline-none"
        />

        {/* State */}
        <label htmlFor="state" className="block text-sm mb-1">
          State
        </label>
        <input
          id="state"
          name="state"
          onChange={handleChange}
          className="mb-5 w-full rounded-md border px-3 py-2 focus:border-blue-500 outline-none"
        />

        <button
          onClick={handleSignup}
          className="w-full rounded-md bg-blue-600 py-2 text-white hover:bg-blue-700"
        >
          Sign Up
        </button>
      </div>
      {/* alll are done */}
    </div>
  );
}
