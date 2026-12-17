
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { signUp } from "../api/AuthServices";

const formSchema = z.object({
  Name: z
    .string()
    .min(1, "Enter Your Name")
    .min(3, "Name must be at least 3 characters"),

  Email: z
    .string()
    .min(1, "Enter Your Email")
    .email("Enter Valid Email"),

  PhoneNumber: z
    .string()
    .min(1, "Enter Your Phone Number")
    .regex(/^\+[1-9]\d{6,14}$/, "Enter valid phone number"),

  Password: z
    .string()
    .min(1, "Enter Your Password")
    .min(6, "Enter at least 6 characters"),
});

function SignUp() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [success, setSuccess] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  async function onSubmit(data) {
    try {
      setLoading(true);
      setApiError("");
      setSuccess("");

      const response = await signUp(
        data.Email,
        data.Password,
        {
          name: data.Name,
          phone: data.PhoneNumber,
        }
      );

      if (response.access_token) {
        setSuccess("Account created successfully!");

        navigate("/dashboard");
      } else {
        setSuccess(
          "Account created! Please check your email to confirm your account."
        );
      }
    } catch (error) {
      const message =
        error.response?.data?.msg ||
        error.response?.data?.message ||
        error.response?.data?.error_description ||
        (!error.response
          ? "Unable to reach Supabase. Check your connection and project URL."
          : "Signup failed. Please try again.");

      setApiError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex justify-center items-center bg-linear-to-r from-red-600 to-gray-900 mx-auto h-screen text-white flex-col">

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="border w-[20rem] py-6 bg-gray-800 flex justify-center items-center flex-col gap-3 rounded-4xl"
      >
        <h2 className="font-bold text-[24px]">
          Sign Up
        </h2>

        <div>
          <label htmlFor="name" className="block">
            Name
          </label>

          <input
            type="text"
            id="name"
            placeholder="Enter Name"
            className="border border-white rounded-md p-2"
            {...register("Name")}
          />

          {errors.Name && (
            <p className="text-red-400 text-sm mt-1">
              {errors.Name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block">
            Email
          </label>

          <input
            type="email"
            id="email"
            placeholder="enter your email"
            className="border border-white rounded-md p-2"
            {...register("Email")}
          />

          {errors.Email && (
            <p className="text-red-400 text-sm mt-1">
              {errors.Email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phoneNumber" className="block">
            Phone Number
          </label>

          <input
            type="tel"
            id="phoneNumber"
            placeholder="+923001234567"
            className="border border-white rounded-md p-2"
            {...register("PhoneNumber")}
          />

          {errors.PhoneNumber && (
            <p className="text-red-400 text-sm mt-1">
              {errors.PhoneNumber.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="password" className="block">
            Password
          </label>

          <input
            type="password"
            id="password"
            placeholder="enter your password"
            className="border border-white rounded-md p-2"
            {...register("Password")}
          />

          {errors.Password && (
            <p className="text-red-400 text-sm mt-1">
              {errors.Password.message}
            </p>
          )}
        </div>

        {apiError && (
          <p className="text-red-400 text-sm text-center px-2">
            {apiError}
          </p>
        )}

        {success && (
          <p className="text-green-400 text-sm text-center px-2">
            {success}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="bg-red-700 hover:bg-red-800 p-2 rounded-lg cursor-pointer disabled:opacity-50"
        >
          {loading ? "Creating Account..." : "Sign Up"}
        </button>

      </form>
    </div>
  );
}

export default SignUp;
