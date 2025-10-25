import React from "react";
import Tabs from "./components/Tabs/Tabs";
import Gallery from "./components/Gallery/Gallery";

export default function App() {
  return (
    <div className="flex min-h-screen p-6">
      {/* Left side (empty but responsive) */}
      <div className="hidden lg:block lg:w-1/2"></div>

      {/* Right side */}
      <div className="w-full lg:w-1/2 flex flex-col gap-8">
        <Tabs />
        <Gallery />
      </div>
    </div>
  );
}
