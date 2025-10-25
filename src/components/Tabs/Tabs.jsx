import React, { useState } from "react";
import { motion } from "framer-motion";
import TabContent from "./TabContent";

export default function Tabs() {
  const tabs = [
    { id: "about", label: "About Me" },
    { id: "exp", label: "Experiences" },
    { id: "rec", label: "Recommended" },
  ];
  const [active, setActive] = useState("about");

  return (
    <div className="bg-[#2b2c31] rounded-3xl p-6 shadow-lg">
      {/* Tab Container */}
      <div className="relative flex justify-around bg-black rounded-2xl overflow-hidden mb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`relative z-10 w-full mx-1 my-1 py-3 font-medium rounded-xl transition-all duration-100
              ${
                active === tab.id
                  ? "bg-[#3a3b40] text-white shadow-inner "
                  : "bg-transparent text-gray-300 hover:bg-[#2e2f33] hover:text-white"
              }`}
          >
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}

        {/* Sliding Background Indicator */}
        <motion.div
          layoutId="active-pill"
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="absolute top-1 bottom-1  rounded-xl bg-[#3a3b40] shadow-lg"
          style={{
            width: `${(100 / tabs.length) - 2}%`,
            left: `calc(${tabs.findIndex((t) => t.id === active) * (100 / tabs.length)}% + 6px)`,
          }}
        ></motion.div>
      </div>

      {/* Tab Content */}
      <TabContent active={active} />
    </div>
  );
}
