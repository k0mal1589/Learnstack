import axios from "axios";
import { useParams } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";

function ResetPassword() {
  const { token } = useParams();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleReset = async () => {
    if (password !== confirm) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      await axios.post(
        `http://localhost:4001/user/reset-password/${token}`,
        { password }
      );
      toast.success("Password reset successfully");
    } catch {
      toast.error("Token expired or invalid");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="card p-6 shadow-lg">
        <h2 className="text-xl font-bold mb-4">Reset Password</h2>

        <input
          type="password"
          placeholder="New password"
          className="input input-bordered w-full mb-2"
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="Confirm password"
          className="input input-bordered w-full"
          onChange={(e) => setConfirm(e.target.value)}
        />

        <button className="btn btn-success w-full mt-4" onClick={handleReset}>
          Reset Password
        </button>
      </div>
    </div>
  );
}

export default ResetPassword;
