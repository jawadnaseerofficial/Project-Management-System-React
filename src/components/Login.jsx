
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../api/AuthServices";
import useAuthStore from "../store/authStore";

function Login() {
  const navigate = useNavigate();

  const setUser = useAuthStore((state) => state.setUser);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await login(email, password);

      setUser(response.user);

      navigate("/dashboard");

    } catch (error) {
      const message =
        error.response?.data?.msg ||
        error.response?.data?.message ||
        error.response?.data?.error_description ||
        (!error.response
          ? "Unable to reach the server. Check your connection or Supabase URL."
          : "Login failed. Please check your credentials.");

      setError(message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center bg-linear-to-r from-red-600 to-gray-900 mx-auto h-screen text-white flex-col">

      <form
        onSubmit={handleLogin}
        className="border w-[20rem] h-[20rem] bg-gray-800 flex justify-center items-center flex-col gap-3 rounded-4xl"
      >
        <h2 className="font-bold text-[24px]">
          Login Your Account
        </h2>

        <div>
          <label htmlFor="email" className="block">
            Email
          </label>

          <input
            type="email"
            id="email"
            placeholder="enter your email"
            className="border border-white rounded-md p-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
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
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && (
          <p className="text-red-300 text-sm text-center px-2">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="bg-red-700 hover:bg-red-800 p-2 rounded-lg cursor-pointer disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-[14px]">
          Create an Account?{" "}
          <Link to="/signup" className="text-red-300">
            Sign Up
          </Link>
        </p>

      </form>
    </div>
  );
}

export default Login;
