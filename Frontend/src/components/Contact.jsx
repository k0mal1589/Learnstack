import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

import contactImage from "../assets/contact.jpg";

function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await axios.post("http://localhost:4001/api/contact", {
        fullname: data.name,
        email: data.email,
        message: data.message,
      });

      toast.success("Message sent successfully 🚀");
      reset();
    } catch (error) {
      console.error(error);
      toast.error("Failed to send message ❌");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-slate-900 px-4">
      <div className="w-full max-w-5xl bg-white dark:bg-slate-800 rounded-xl shadow-xl overflow-hidden flex flex-col md:flex-row relative">

        {/* 🔷 LearnStack Logo */}
        <div className="absolute top-4 left-4 z-10">
          <h1 className="text-xl font-extrabold text-pink-500">
            <a href="/">Learn<span className="text-gray-800 dark:text-white">Stack</span></a></h1>
        </div>

        {/* ❌ Close Button */}
        <Link
          to="/"
          className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3 z-10"
        >
          ✕
        </Link>

        {/* 🖼️ Left Image */}
        <div className="hidden md:flex md:w-1/2">
          <img
            src={contactImage}
            alt="Contact us"
            className="w-full h-full object-cover"
          />
        </div>

        {/* 📝 Form Section */}
        <div className="w-full md:w-1/2 p-8 pt-14">
          <h3 className="font-bold text-2xl mb-2 text-gray-800 dark:text-white">
            Contact Us
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-300 mb-6">
            We'd love to hear from you.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

            {/* Name */}
            <div>
              <input
                type="text"
                placeholder="Your full name"
                className="input input-bordered w-full"
                {...register("name", { required: true })}
              />
              {errors.name && (
                <p className="text-error text-sm mt-1">
                  Name is required
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <input
                type="email"
                placeholder="your@email.com"
                className="input input-bordered w-full"
                {...register("email", { required: true })}
              />
              {errors.email && (
                <p className="text-error text-sm mt-1">
                  Email is required
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <textarea
                placeholder="Type your message..."
                className="textarea textarea-bordered w-full h-28"
                {...register("message", { required: true })}
              />
              {errors.message && (
                <p className="text-error text-sm mt-1">
                  Message is required
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="btn btn-primary w-full hover:scale-105 transition-transform"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
