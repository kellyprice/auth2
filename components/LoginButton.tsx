"use client";

import React from "react";

export default function LoginButton() {
  async function handleClick(e: React.MouseEvent) {
    e.preventDefault();
    try {
      const res = await fetch("/auth/login");
      if (!res.ok) throw new Error("Network response was not ok");
      const data = await res.json();
      const url = data?.authUrl;
      if (url) window.location.href = url;
    } catch (err) {
      console.error("Failed to get auth URL:", err);
    }
  }

  return (
    <button
      onClick={handleClick}
      className="bg-white text-gray-800 px-4 py-2 rounded shadow hover:bg-gray-100 hover:cursor-pointer inline-flex items-center justify-center"
    >
      Login
    </button>
  );
}
