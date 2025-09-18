
"use client";

import React from "react";

const Home: React.FC = () => {
  return (
    <div className="text-center">
      <img
        src="Homepage Banner.jpg"
        alt="Homepage Banner.jpg"
        className="mx-auto rounded-2xl shadow-lg mb-6"
      />
      <h1 className="text-4xl font-bold mb-4">Welcome to My Website</h1>
      <p className="text-lg text-gray-700">
        This is a simple homepage built with Next.js 15, TypeScript and Tailwind CSS.
      </p>
    </div>
  );
};

export default Home;