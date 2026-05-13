import React, { useContext } from "react";
import { CarFormContext } from "../contexts/CarFormContext";
import "../css/StepIndicator.css"; // Ensure you have the CSS for styling

const steps = ["Basic", "Details", "Pricing", "Finish"];

export const StepIndicator = () => {
  const { currentStep } = useContext(CarFormContext);

  return (
    <div className="container mt-4">
      <div className="row text-center align-items-center justify-content-center">
        {steps.map((label, index) => (
          <React.Fragment key={index}>
            <div className="col-auto">
              <div
                className={`circle-step border rounded-circle d-flex align-items-center justify-content-center  ${
                  index + 1 === currentStep
                    ? "text-muted border-primary" // Bước hiện tại → xanh lá đặc
                    : index + 1 < currentStep
                    ? "text-primary border-primary bg-primary text-white" // Đã hoàn thành → outline xanh lá
                    : "text-muted border-secondary" // Chưa đến → xám
                }`}
              >
                {index + 1 < currentStep ? <i class="fa-solid fa-check"></i> : index + 1}
              </div>
              <div
                className={`mt-2 small fw-bold ${
                  index + 1 === currentStep
                    ? "text-primary"
                    : index + 1 < currentStep
                    ? "text-primary"
                    : "text-muted"
                }`}
              >
                {label}
              </div>
            </div>
            {index < steps.length - 1 && (
              <div className="col-auto">
                <div className="step-line" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
