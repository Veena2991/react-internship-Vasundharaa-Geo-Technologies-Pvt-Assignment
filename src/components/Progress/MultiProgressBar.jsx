import { useState } from "react";

export default function MultiProgressBar() {
  // Initial values for 3 sub-bars
  const [values, setValues] = useState([25, 50, 80]);

  // Calculate main bar value (average)
  const mainValue = Math.round(values.reduce((a, b) => a + b, 0) / values.length);

  // Handle input changes with validation
  const handleChange = (index, newValue) => {
    let val = Number(newValue);
    if (isNaN(val)) val = 0;
    if (val < 0) val = 0;
    if (val > 100) val = 100;

    setValues((prev) => prev.map((v, i) => (i === index ? val : v)));
  };

  // Determine color based on value
  const getColor = (val) => {
    if (val < 40) return "bg-red-500";
    if (val > 70) return "bg-green-500";
    return "bg-yellow-500";
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-4 rounded shadow">
      <h2 className="text-xl font-bold mb-3">Dynamic Multi-Input Progress Bar</h2>

      {/* Main Bar */}
      <div className="mb-4">
        <label className="block mb-1 font-semibold">Main Bar (Average): {mainValue}%</label>
        <div className="w-full h-6 bg-gray-200 rounded overflow-hidden">
          <div
            className={`${getColor(mainValue)} h-6 transition-all duration-500`}
            style={{ width: `${mainValue}%` }}
          ></div>
        </div>
      </div>

      {/* Sub-bars */}
      {values.map((value, index) => (
        <div key={index} className="mb-4">
          <label className="block mb-1">Input {index + 1}: {value}%</label>
          <input
            type="number"
            min="0"
            max="100"
            value={value}
            onChange={(e) => handleChange(index, e.target.value)}
            className="border p-1 w-full rounded mb-1"
          />
          <div className="w-full h-4 bg-gray-200 rounded overflow-hidden">
            <div
              className={`${getColor(value)} h-4 transition-all duration-500`}
              style={{ width: `${value}%` }}
            ></div>
          </div>
        </div>
      ))}

      <p className="text-sm text-gray-600 mt-2">
        Enter numbers between 0–100. Bars update dynamically.
      </p>
    </div>
  );
}
