// CheckboxGroup.js
import React from "react";
import styled from "styled-components";
import { useFormContext } from "./FormContext";

const CheckboxContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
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

const CheckboxGroup = ({ name, options }) => {
  const { formData, updateFormData } = useFormContext();

  const handleCheckboxChange = (label) => {
    const currentValues = formData[name] || [];
    updateFormData(
      name,
      currentValues.includes(label)
        ? currentValues.filter((item) => item !== label)
        : [...currentValues, label],
    );
  };

  return (
    <CheckboxContainer>
      {options.map((label) => (
        <StyledLabel key={label}>
          <input
            type="checkbox"
            checked={(formData[name] || []).includes(label)}
            onChange={() => handleCheckboxChange(label)}
          />
          {label}
        </StyledLabel>
      ))}
    </CheckboxContainer>
  );
};

export default CheckboxGroup;
