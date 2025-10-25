import React, { useState } from "react";
import GalleryImage from "./GalleryImage";
import { FaArrowLeft, FaArrowRight, FaPlus } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Gallery() {
  const [images, setImages] = useState([
    "/images/img1.jpg",
    "/images/img2.jpg",
    "/images/img3.jpg",
    "/images/img4.jpg",
    "/images/img5.jpg",
  ]);

  const [index, setIndex] = useState(0);
  const [blinkLeft, setBlinkLeft] = useState(false);
  const [blinkRight, setBlinkRight] = useState(false);

  const next = () => {
    if (index < images.length - 3) {
      setIndex(index + 1);
      setBlinkRight(false);
    } else {
      // Blink the LEFT arrow when trying to go beyond the right end
      setBlinkRight(true);
      setTimeout(() => setBlinkRight(false), 600);
    }
  };

  const prev = () => {
    if (index > 0) {
      setIndex(index - 1);
      setBlinkLeft(false);
    } else {
      // Blink the RIGHT arrow when trying to go beyond the left end
      setBlinkLeft(true);
      setTimeout(() => setBlinkLeft(false), 600);
    }
  };

  return (
    <div className="relative bg-[#2b2c31] rounded-3xl p-6 shadow-lg overflow-hidden transition-all">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold bg-black px-5 py-2 rounded-xl">
          Gallery
        </h2>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-[#4a4c52] hover:bg-[#5a5c62] px-4 py-2 rounded-lg transition">
            <FaPlus /> ADD IMAGE
          </button>

          {/* Left Arrow */}
          <button
            onClick={prev}
            className={`relative bg-[#3a3b40] p-3 rounded-full transition-all duration-300 hover:bg-[#4a4b50]
              ${blinkRight ? "ring-4 ring-sky-400/40" : ""}`}
          >
            <FaArrowLeft />
          </button>

          {/* Right Arrow */}
          <button
            onClick={next}
            className={`relative bg-[#3a3b40] p-3 rounded-full transition-all duration-300 hover:bg-[#4a4b50]
              ${blinkLeft ? "ring-4 ring-sky-400/40" : ""}`}
          >
            <FaArrowRight />
          </button>
        </div>
      </div>

      {/* Images */}
      <motion.div
        className="flex transition-transform duration-500"
        animate={{ x: `-${index * 33.33}%` }}
      >
        {images.map((img, i) => (
          <GalleryImage key={i} src={img} />
        ))}
      </motion.div>
    </div>
  );
}
