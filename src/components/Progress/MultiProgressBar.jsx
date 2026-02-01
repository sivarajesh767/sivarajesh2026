import React, { useState } from "react";

const MultiProgressBar = () => {
  const [values, setValues] = useState([20, 50, 80]);

  const handleChange = (i, val) => {
    const newValues = [...values];
    newValues[i] = Number(val);
    setValues(newValues);
  };

  const average = values.reduce((a, b) => a + b, 0) / values.length;

  return (
    <div>
      <h3>Multi Progress Bar</h3>
      {values.map((val, i) => (
        <div key={i}>
          <input
            type="number"
            value={val}
            onChange={(e) => handleChange(i, e.target.value)}
          />
          <div className={`h-2 ${val < 40 ? "bg-red-500" : "bg-green-500"}`} style={{ width: `${val}%` }} />
        </div>
      ))}
      <div className="h-3 bg-blue-500" style={{ width: `${average}%` }} />
    </div>
  );
};

export default MultiProgressBar;