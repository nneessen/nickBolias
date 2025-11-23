// RadioGroup.js
import React from "react";
import styled from "styled-components";
import { useFormContext } from "./FormContext";

const RadioContainer = styled.div`
  display: flex;
  gap: 1.6rem;
`;

const StyledLabel = styled.label`
  display: flex;
  align-items: center;
  font-size: 1.4rem;
  color: var(--color-grey-700);

  input {
    margin-right: 0.8rem;
    accent-color: var(--color-brand-600);
  }
`;

const RadioGroup = ({ name, options }) => {
  const { formData, updateFormData } = useFormContext();

  return (
    <RadioContainer>
      {options.map((option) => (
        <StyledLabel key={option.value}>
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={formData[name] === option.value}
            onChange={() => updateFormData(name, option.value)}
          />
          {option.label}
        </StyledLabel>
      ))}
    </RadioContainer>
  );
};

export default RadioGroup;
