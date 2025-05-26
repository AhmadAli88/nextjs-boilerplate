// components/ui/Loader.js
'use client';
import { useState } from "react";
import PuffLoader from "react-spinners/PuffLoader";

export function LoaderCenter() {
  const override = {
    display: "block",
    margin: "0 auto",
  };
  let [loading, setLoading] = useState(true);
  return (
    <div className="text-align-center">
      <PuffLoader loading={loading} cssOverride={override} size={50} />
    </div>
  );
}

export function LoaderPageWithoutBG() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
        <p className="mt-4 text-gray-600">Loading...</p>
      </div>
    </div>
  );
}