import React from "react";

export default function TabContent({ active }) {
  const content = {
    about: (
      <p>
        Hello! I’m Dave, your sales rep here from Salesforce. I’ve been working at this awesome
        company for 3 years now. I was born and raised in Albany, NY and have been living in Santa
        Carla for the past 10 years with my wife Tiffany and my 4-year-old twin daughters Emma and
        Ella. Both of them are just starting school, so my calendar is usually blocked between 9–10
        AM!
      </p>
    ),
    exp: (
      <p>
        I’ve worked across multiple domains in Salesforce, managing client relationships and
        developing sales strategies. My past experience includes customer retention, product demos,
        and onboarding. I love mentoring junior reps and learning new tech tools.
      </p>
    ),
    rec: (
      <p>
        “Dave has been an amazing team player and mentor. His ability to connect with clients is
        unmatched.” – Carla M. <br />
        “He consistently exceeds sales targets while keeping the team motivated.” – John R.
      </p>
    ),
  };

  return (
    <div className="bg-[#2e3036] rounded-xl p-4 text-gray-200 min-h-[180px]">
      {content[active]}
    </div>
  );
}
