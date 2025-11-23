import styled from "styled-components";
import { motion } from "framer-motion";
import React from "react";

const SectionContainer = styled(motion.section)`
  padding: 100px 20px;
  min-height: ${({ height }) =>
    height || "70vh"}; /* Dynamically set min height */
  width: ${({ width }) => width || "100%"}; /* Dynamically set width */
  background-color: ${({ bgColor }) => `var(--color-${bgColor})` || "#fff"};
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  scroll-snap-align: start;
  margin-top: 2rem;
  border-radius: 0.5rem;

  /* Mobile responsiveness */
  @media (max-width: 768px) {
    padding: 60px 15px; /* Reduce padding on tablets */
    min-height: ${({ height }) =>
      height || "50vh"}; /* Adjust height on tablets */
  }

  @media (max-width: 480px) {
    padding: 40px 10px; /* Further reduce padding on smaller screens */
    min-height: ${({ height }) =>
      height || "40vh"}; /* Adjust min height on small screens */
    flex-direction: column; /* Stack children vertically */
    text-align: left; /* Align text to the left for readability on smaller screens */
  }
`;

const Section = React.forwardRef(
  ({ children, bgColor, height, width }, ref) => {
    return (
      <SectionContainer
        ref={ref}
        bgColor={bgColor}
        height={height} // Pass down height prop
        width={width} // Pass down width prop
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        {children}
      </SectionContainer>
    );
  },
);

Section.displayName = "Section";

export default Section;
