import React from "react";
import styled from "styled-components";

// Styled wrapper for the checkbox input
const CheckboxWrapper = styled.div`
  display: flex;
  align-items: center;
  margin: 10px 0;

  label {
    margin-left: 8px;
  }
`;

const StyledCheckbox = styled.input`
  cursor: pointer;
`;

const Checkbox = ({ label, name, checked, onChange }) => {
  return (
    <CheckboxWrapper>
      <StyledCheckbox
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
      />
      <label>{label}</label>
    </CheckboxWrapper>
  );
};

export default Checkbox;
