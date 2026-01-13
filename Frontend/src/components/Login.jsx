import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

function Login() {
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");

  const { register, handleSubmit, formState: { errors } } = useForm();

  const handleForgotPassword = async () => {
    if (!forgotEmail) {
      toast.error("Email is required");
      return;
    }
    try {
      const res = await axios.post(
        "http://localhost:4001/user/forgot-password",
        { email: forgotEmail }
      );
      toast.success(res.data.message);
      setShowForgot(false);
      setForgotEmail("");
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  const onSubmit = async (data) => {
    try {
      const res = await axios.post("http://localhost:4001/user/login", {
        email: data.email,
        password: data.password
      });
      if (res.data) {
        toast.success("Logged in successfully!");
        document.getElementById("my_modal_3").close();
        localStorage.setItem("Users", JSON.stringify(res.data.user));
        setTimeout(() => window.location.reload(), 1000);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div>
      
      <dialog id="my_modal_3" className="modal">
        <div className="modal-box w-96 max-w-full p-6">
          <form onSubmit={handleSubmit(onSubmit)} method="dialog">
            <Link
              to="/"
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
              onClick={() => document.getElementById("my_modal_3").close()}
            >
              ✕
            </Link>

            <h3 className="font-bold text-lg text-center mb-4">Login</h3>

            {/* Email */}
            <div className="mb-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-2 border rounded-md outline-none"
                {...register("email", { required: true })}
              />
              {errors.email && (
                <span className="text-sm text-red-500">This field is required</span>
              )}
            </div>

            {/* Password */}
            <div className="mb-4">
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-3 py-2 border rounded-md outline-none"
                {...register("password", { required: true })}
              />
              {errors.password && (
                <span className="text-sm text-red-500">This field is required</span>
              )}
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-pink-500 text-white rounded-md px-3 py-2 hover:bg-pink-700 duration-200 mb-3"
            >
              Login
            </button>

            {/* Signup / Forgot Password */}
            <div className="flex justify-between items-center mb-2 text-sm">
              <span>
                Not registered?{" "}
                <Link to="/signup" className="underline text-blue-500 cursor-pointer">
                  Signup
                </Link>
              </span>
              <button
                type="button"
                onClick={() => setShowForgot(!showForgot)}
                className="text-red-500 underline cursor-pointer"
              >
                Forgot password?
              </button>
            </div>

            {/* Forgot Password Input */}
            {showForgot && (
              <div className="flex gap-2 mt-2">
                <input
                  type="email"
                  placeholder="Enter your registered email"
                  className="input input-bordered w-full"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                />
                <button
                  type="button"
                  className="btn btn-sm btn-success"
                  onClick={handleForgotPassword}
                >
                  Send
                </button>
              </div>
            )}
          </form>
        </div>
      </dialog>
    </div>
  );
}

export default Login;
