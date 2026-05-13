import { useContext } from "react";
import { CarFormContext } from "../contexts/CarFormContext";
import { StepIndicator } from "./StepIndicator";
import { AddCarStep1 } from "./AddCarStep1";
import { AddCarStep2 } from "./AddCarStep2";
import { AddCarStep3 } from "./AddCarStep3";
import { AddCarStep4 } from "./AddCarStep4";
import NavigationBar from "../Component/NavigationBar";

export const AddCarForm = () => {
  const { currentStep } = useContext(CarFormContext);

  return (
    <div>
      <StepIndicator currentStep={currentStep} />
      {currentStep === 1 && <AddCarStep1 />}
      {currentStep === 2 && <AddCarStep2 />}
      {currentStep === 3 && <AddCarStep3 />}
      {currentStep === 4 && <AddCarStep4 />}
    </div>
  );
};
