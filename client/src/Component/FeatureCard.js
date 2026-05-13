import React from "react";

const FeatureCard = ({ icon, title }) => {
  return (
    <div className="text-center p-3 h-100">
      <div className="icon-box bg-light-primary text-primary rounded-circle mx-auto mb-3">
        <i className={`fas ${icon} fs-4`}></i>
      </div>
      <h4 className="h5 mb-0">{title}</h4>
    </div>
  );
};

export default FeatureCard;