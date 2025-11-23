// StepThree.js
import React from "react";
import { useFormContext } from "react-hook-form";
import styled from "styled-components";

const StepThree = () => {
  const { register } = useFormContext();

  return (
    <Container>
      <Heading>Male or Female</Heading>
      <RadioGroup>
        <Label>
          <RadioInput
            type="radio"
            value="male"
            {...register("gender", { required: "Please select your gender" })}
          />
          Male
        </Label>
        <Label>
          <RadioInput
            type="radio"
            value="female"
            {...register("gender", { required: "Please select your gender" })}
          />
          Female
        </Label>
      </RadioGroup>
    </Container>
  );
};

export default StepThree;

// Styled-components

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 2rem;
  align-items: center;
`;

const Heading = styled.h3`
  font-size: 1.5rem;
  color: #333;
  font-weight: 600;
  text-align: center;
`;

const RadioGroup = styled.div`
  display: flex;
  gap: 2rem;
  justify-content: center;
  align-items: center;
`;

const Label = styled.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.2rem;
  color: #444;
  cursor: pointer;
`;

const RadioInput = styled.input`
  accent-color: #007bff;
  width: 1.2rem;
  height: 1.2rem;
  cursor: pointer;
`;
