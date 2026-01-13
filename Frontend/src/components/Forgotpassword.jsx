import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";

function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleSubmit = async () => {
    try {
      await axios.post("http://localhost:4001/user/forgot-password", { email });
      toast.success("Reset link sent to email");
    } catch (err) {
      toast.error("User not found");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="card p-6 shadow-lg">
        <h2 className="text-xl font-bold mb-4">Forgot Password</h2>

        <input
          type="email"
          placeholder="Enter your email"
          className="input input-bordered w-full"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="btn btn-primary w-full mt-4" onClick={handleSubmit}>
          Send Reset Link
        </button>
      </div>
    </div>
  );
}

export default ForgotPassword;
