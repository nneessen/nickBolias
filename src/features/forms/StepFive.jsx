// StepFive.js
import React from "react";
import { useFormContext } from "react-hook-form";

const StepFive = () => {
  const { register } = useFormContext();

  return (
    <div>
      <h3>Do you have any major health issues/concerns?</h3>
      <label>
        <input
          type="radio"
          value="yes"
          {...register("health", { required: "This question is required" })}
        />
        Yes
      </label>
      <label>
        <input
          type="radio"
          value="no"
          {...register("health", { required: "This question is required" })}
        />
        No
      </label>
    </div>
  );
};

export default StepFive;
