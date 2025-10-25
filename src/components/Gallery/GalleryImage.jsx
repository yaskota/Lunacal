import React from "react";

export default function GalleryImage({ src }) {
  return (
    <div className="min-w-[33.33%] px-2">
      <div className="rounded-2xl overflow-hidden shadow-md transition-all duration-500 hover:scale-105 hover:-translate-y-3 hover:rotate-[-5deg]">
        <img
          src={src}
          alt="Gallery"
          className="w-full h-48 object-cover grayscale hover:grayscale-0 transition-all duration-500"
        />
      </div>
    </div>
  );
}
