import React from "react";

const LandingPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-50">
      <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md text-center">
        <div className="text-green-500 text-6xl mb-4">✓</div>
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Welcome, thank you.
        </h1>
        <p className="text-gray-600 text-lg">
          Your loan application is being processed.
        </p>
      </div>
    </div>
  );
};

export default LandingPage;