import React from "react";
import { useFormContext } from "react-hook-form";
import styled from "styled-components";

const InputField = styled.input`
  padding: 0.5rem;
  margin: 0.5rem;
  border: 1px solid var(--color-grey-200);
  border-radius: 0.5rem;
  width: 100%;
`;

const Input = ({ name, validation, placeholder }) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div>
      <InputField {...register(name, validation)} placeholder={placeholder} />
      {errors[name] && <span>{errors[name].message}</span>}
    </div>
  );
};

export default Input;
