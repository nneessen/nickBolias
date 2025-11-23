import React from "react";
import styled from "styled-components";

// Styled wrapper for the radio button
const RadioButtonWrapper = styled.div`
  display: flex;
  align-items: center;
  margin: 10px 0;

  label {
    margin-left: 8px;
  }
`;

const StyledRadioButton = styled.input`
  cursor: pointer;
`;

const RadioButton = ({ label, name, value, checked, onChange }) => {
  return (
    <RadioButtonWrapper>
      <StyledRadioButton
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
      />
      <label>{label}</label>
    </RadioButtonWrapper>
  );
};

export default RadioButton;
