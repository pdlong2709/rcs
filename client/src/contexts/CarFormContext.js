import React, { createContext, useState } from "react";

export const CarFormContext = createContext();
export const CarFormProvider = ({ children }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [additionsFunctions, setAdditionsFunctions] = useState({
    bluetooth: false,
    gps: false,
    camera: false,
    sunRoof: false,
    childLock: false,
    childSeat: false,
    dvd: false,
    usb: false,
  });
  const [carData, setCarData] = useState({
    step1: {
      name: "",
      licensePlate: "",
      brand: "",
      productionYear: "",
      transmission: "Manual",
      color: "",
      model: "",
      seats: "",
      fuel: "",
      image: null,
    },
    step2: {
      fuelConsumption: "",
      address: "",
      description: "",
      imageFront: null,
      imageBack: null,
      imageLeft: null,
      imageRight: null,
    },
    step3: {
      basePrice: 0,
      deposit: 0,
      termOfUse: "",
    },
  });

  const updateStepData = (step, data) => {
    setCarData((prevData) => ({
      ...prevData,
      [step]: { ...prevData[step], ...data },
    }));
  };

  const resetForm = () => {
    setCarData({
      step1: {
        name: "",
        licensePlate: "",
        brand: "",
        productionYear: "",
        transmission: "Manual",
        color: "",
        model: "",
        seats: "",
        fuel: "Petrol",
        image: null,
      },
      step2: {
        fuelConsumption: "",
        address: "",
        description: "",
        imageFont: null,
        imageBack: null,
        imageLeft: null,
        imageRight: null,
      },
      step3: {
        basePrice: "",
        deposit: "",
        termOfUse: "",
      },
    });
    setCurrentStep(1);
  };

  const nextStep = () => {
    setCurrentStep((prevStep) => Math.min(prevStep + 1, 4));
  };
  const prevStep = () => {
    setCurrentStep((prevStep) => Math.max(prevStep - 1, 4));
  };
  


  return (
    <CarFormContext.Provider
      value={{
        carData,
        updateStepData,
        nextStep,
        prevStep,
        currentStep,
        setCurrentStep,
        additionsFunctions,
        setAdditionsFunctions,
        setCarData,
        resetForm,
      }}
    >
      {children}
    </CarFormContext.Provider>
  );
};
