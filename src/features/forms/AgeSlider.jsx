import React, { useEffect } from "react";
import styled from "styled-components";
import { useFormContext } from "react-hook-form";

const SliderContainer = styled.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const StyledSlider = styled.input`
  width: 80%;
  max-width: 600px;
  appearance: none;
  margin-top: 1rem;
  height: 8px;
  background: #ddd;
  border-radius: 5px;
  outline: none;
  transition: background 0.3s ease-in-out;

  &::-webkit-slider-thumb {
    appearance: none;
    width: 20px;
    height: 20px;
    background: #007bff;
    border-radius: 50%;
    cursor: pointer;
    transition: transform 0.3s ease;
  }

  &:hover {
    background: #ccc;
  }

  &::-webkit-slider-thumb:hover {
    transform: scale(1.2);
    background: #0056b3;
  }
`;

const AgeSlider = ({ name }) => {
  const { register, setValue, watch } = useFormContext();
  const ageValue = watch(name); // Directly track age value

  // Ensure age is registered
  useEffect(() => {
    register(name, { required: "Age is required" });
  }, [register, name]);

  return (
    <SliderContainer>
      <label>Age: {ageValue}</label>
      <StyledSlider
        type="range"
        min="18"
        max="100"
        value={ageValue || 18} // Default value if age is undefined
        onChange={(e) => setValue(name, e.target.value)} // Update only form value
      />
    </SliderContainer>
  );
};

export default AgeSlider;
