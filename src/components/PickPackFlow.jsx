
import React, { useState } from "react";

function PickPackFlow() {
  const steps = [
    "Order Received",
    "Picking",
    "Packing",
    "Dispatched"
  ];

  const [currentStep, setCurrentStep] = useState(0);

  return (
    <div>
      <h2>Pick & Pack Flow</h2>

      {steps.map((step, index) => (
        <p
          key={index}
          style={{
            color: index <= currentStep ? "green" : "gray",
            fontWeight: "bold"
          }}
        >
          {index + 1}. {step}
        </p>
      ))}

      <button
        onClick={() =>
          setCurrentStep(
            Math.min(currentStep + 1, 3)
          )
        }
      >
        Next Step
      </button>

      <button onClick={() => setCurrentStep(0)}>
        Reset
      </button>
    </div>
  );
}

export default PickPackFlow;
