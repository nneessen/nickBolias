import React from "react";
import styled from "styled-components";

// Styled component for the slider input
const StyledSlider = styled.input`
  width: 100%;
  margin: 10px 0;
`;

const Slider = ({ value, min, max, onChange }) => {
  return (
    <div>
      <StyledSlider
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={onChange}
      />
      <p>{value}</p>
    </div>
  );
};

export default Slider;
