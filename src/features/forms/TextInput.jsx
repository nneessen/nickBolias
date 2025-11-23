// TextInput.js
import React from "react";
import styled from "styled-components";
import { useFormContext } from "./FormContext";

const StyledInput = styled.input`
  width: 100%;
  padding: 0.8rem;
  border: 1px solid var(--color-grey-300);
  border-radius: var(--border-radius-md);
  background-color: var(--color-grey-100);
  color: var(--color-grey-700);
  font-size: 1.6rem;
  transition: border-color 0.2s;

  &:focus {
    border-color: var(--color-brand-600);
    outline: none;
  }
`;

const TextInput = ({ name, placeholder }) => {
  const { formData, updateFormData } = useFormContext();

  return (
    <StyledInput
      type="text"
      name={name}
      placeholder={placeholder}
      value={formData[name] || ""}
      onChange={(e) => updateFormData(name, e.target.value)}
    />
  );
};

export default TextInput;
