// StepTwo.js
import React from "react";
import { useFormContext } from "react-hook-form";
import styled from "styled-components";

const CheckboxLabel = styled.label`
  display: block;
  margin-bottom: 1rem;
`;

const StepTwo = () => {
  const { register } = useFormContext();
  const reasons = [
    "Pay off my mortgage",
    "Pay portion of my mortgage",
    "Protect my equity",
    "Not Sure",
  ];

  return (
    <div>
      <h3>Why are you looking for mortgage protection?</h3>
      {reasons.map((reason) => (
        <CheckboxLabel key={reason}>
          <input type="checkbox" value={reason} {...register("reason")} />
          {reason}
        </CheckboxLabel>
      ))}
    </div>
  );
};

export default StepTwo;
