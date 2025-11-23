import React from "react";
import styled from "styled-components";

const FormRowWrapper = styled.div`
  margin-bottom: 1rem;
`;

const Label = styled.label`
  display: block;
  font-size: 1rem;
  margin-bottom: 0.5rem;
`;

const FormRow = ({ label, children }) => {
  return (
    <FormRowWrapper>
      <Label>{label}</Label>
      {children}
    </FormRowWrapper>
  );
};

export default FormRow;
