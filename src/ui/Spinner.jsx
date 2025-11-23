import React from "react";
import styled, { keyframes } from "styled-components";

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const SpinnerWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100px; /* Adjust as needed */
`;

const SpinnerCircle = styled.div`
  width: 40px; /* Spinner size */
  height: 40px;
  border: 4px solid rgba(0, 0, 0, 0.2); /* Outer circle color */
  border-top: 4px solid var(--color-blue-700); /* Spinner color */
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;

const Spinner = () => (
  <SpinnerWrapper>
    <SpinnerCircle />
  </SpinnerWrapper>
);

export default Spinner;
