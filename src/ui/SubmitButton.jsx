import React from "react";
import styled from "styled-components";

const Button = styled.button`
  padding: 10px 20px;
  background-color: #22c55e;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: #16a34a;
  }
`;

const SubmitButton = ({ children }) => {
  return <Button type="submit">{children}</Button>;
};

export default SubmitButton;
