import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ConsentPage = () => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (otp === "111111") {
      setError("");
      navigate("/landing");
    } else {
      setError("Invalid OTP. Please try again.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-2">
          Consent Verification
        </h1>
        <p className="text-center text-gray-500 mb-6">
          Please enter the OTP to proceed with your loan application.
        </p>
        <input
          type="text"
          maxLength={6}
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter 6-digit OTP"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-center text-xl tracking-widest focus:outline-none focus:ring-2 focus:ring-orange-400 mb-4"
        />
        {error && (
          <p className="text-red-500 text-sm text-center mb-4">{error}</p>
        )}
        <button
          onClick={handleSubmit}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition duration-200"
        >
          Verify OTP
        </button>
      </div>
    </div>
  );
};

export default ConsentPage;