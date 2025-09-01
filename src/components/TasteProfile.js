 import React from "react";
import "./TasteProfile.css";

const TasteProfile = () => {
  // static data from design (example values)
  const tasteData = [
    { id: 1, label: "Sweetness", value: 90 },
    { id: 2, label: "Richness", value: 75 },
    { id: 3, label: "Smoothness", value: 80 },
    { id: 4, label: "Floral Notes", value: 60 },
    { id: 5, label: "Herbal Notes", value: 50 },
  ];

  return (
    <div className="taste-profile">
      <h2 className="taste-title">Taste Profile</h2>
      <div className="taste-list">
        {tasteData.map((taste) => (
          <div key={taste.id} className="taste-item">
            <div className="taste-label">{taste.label}</div>
            <div className="taste-bar">
              <div
                className="taste-bar-fill"
                style={{ width: `${taste.value}%` }}
              ></div>
            </div>
            <div className="taste-value">{taste.value}%</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TasteProfile;
