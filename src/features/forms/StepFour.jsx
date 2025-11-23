import React, { useState } from "react";
import { useFormContext } from "react-hook-form";
import styled from "styled-components";
import AgeSlider from "./AgeSlider";

const StepFour = () => {
  const { setValue } = useFormContext();
  const [age, setAge] = useState(18);

  const handleSliderChange = (newAge) => {
    setAge(newAge);
    setValue("age", newAge);
  };

  return (
    <Container>
      <Heading>What is your age?</Heading>
      <SliderContainer>
        <AgeSlider name="age" onChange={handleSliderChange} />{" "}
      </SliderContainer>
    </Container>
  );
};

export default StepFour;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
  width: 100%;
`;

const Heading = styled.h3`
  font-size: 1.5rem;
  color: #333;
  margin-bottom: 1.5rem;
`;

const SliderContainer = styled.div`
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;
