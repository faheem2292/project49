"use client";
import React from "react";
import Image from "next/image";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-8">
      {/* Text Center */}
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Balanced Layout</h1>
      <p className="text-gray-600 mb-10 text-center max-w-lg">
        A fresh and minimal design with text in the middle and supporting images
        on both sides for balance.
      </p>

      {/* Images Left + Right */}
      <div className="flex flex-col md:flex-row items-center gap-6">
        <img
          src="aaa.jfif"
          alt="Nature Left"
          width={500}
          height={180}
          className="rounded-lg shadow"
        />

        <img
          src="ooo.jfif"
          alt="Nature Right"
          width={500}
          height={180}
          className="rounded-lg shadow"
        />
      </div>
    </div>
  );
};

export default Home;
