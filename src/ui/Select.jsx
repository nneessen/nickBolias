import React from "react";
import { useFormContext } from "react-hook-form";
import styled from "styled-components";

const SelectField = styled.select`
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 0.5rem;
  margin-bottom: 2rem;
  width: ${({ width }) => width || "100%"};
`;

const Select = ({ name, validation, options, width }) => {
  const { register, formState: { errors } = {} } = useFormContext(); // Destructure safely

  return (
    <div>
      <SelectField {...register(name, validation)} width={width}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </SelectField>
      {errors && errors[name] && <span>{errors[name]?.message}</span>}
    </div>
  );
};

export default Select;
