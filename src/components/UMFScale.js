 import React from "react";
import "./UMFScale.css";

const UMFScale = () => {
  // static data based on design
  const scaleLevels = [
    { id: 1, label: "UMF 5+", active: false },
    { id: 2, label: "UMF 10+", active: false },
    { id: 3, label: "UMF 15+", active: true }, // highlight this (example)
    { id: 4, label: "UMF 20+", active: false },
  ];

  return (
    <div className="umf-scale">
      <h2 className="umf-title">UMF Scale</h2>
      <div className="umf-levels">
        {scaleLevels.map((level) => (
          <div
            key={level.id}
            className={`umf-level ${level.active ? "active" : ""}`}
          >
            {level.label}
          </div>
        ))}
      </div>
    </div>
  );
};

export default UMFScale;
