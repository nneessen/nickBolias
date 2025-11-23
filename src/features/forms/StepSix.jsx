import React from "react";
import { useFormContext } from "react-hook-form";
import styled from "styled-components";

const InputField = styled.input`
  width: 100%;
  padding: 0.8rem;
  margin-bottom: 1rem;
  border-radius: var(--border-radius-sm);
  border: 1px solid var(--color-grey-300);
`;

const CheckboxContainer = styled.div`
  display: flex;
  align-items: flex-start;
  margin-top: 1rem;
`;

const CheckboxLabel = styled.label`
  margin-left: 0.5rem;
  font-size: 0.9rem;
  line-height: 1.4;
`;

const ConsentCheckbox = styled.input`
  margin-top: 0.2rem;
`;

const Link = styled.a`
  color: var(--color-primary);
  text-decoration: underline;
  cursor: pointer;

  &:hover {
    text-decoration: none;
  }
`;

const StepSix = () => {
  const { register, formState: { errors } = {} } = useFormContext();

  return (
    <div>
      <h3>Where should we reach out with your offer?</h3>

      <InputField
        placeholder="First Name"
        {...register("firstName", { required: "First name is required" })}
      />
      {errors.firstName && <span>{errors.firstName.message}</span>}

      <InputField
        placeholder="Last Name"
        {...register("lastName", { required: "Last name is required" })}
      />
      {errors.lastName && <span>{errors.lastName.message}</span>}

      <InputField
        type="email"
        placeholder="Email"
        {...register("email", { required: "Email is required" })}
      />
      {errors.email && <span>{errors.email.message}</span>}

      <InputField
        placeholder="Phone Number"
        {...register("phone", { required: "Phone number is required" })}
      />
      {errors.phone && <span>{errors.phone.message}</span>}

      <CheckboxContainer>
        <ConsentCheckbox
          type="checkbox"
          {...register("consent", {
            required: "You must consent to receive SMS/phone calls",
          })}
        />
        <CheckboxLabel>
          You agree to receive automated follow-up, reminder, and promotional
          messages with varying frequency. Txt and data rates may apply. Reply
          STOP to end. Text HELP for help. Click for{" "}
          <Link href="/terms-of-service" target="_blank">
            Terms of Service
          </Link>
          ,{" "}
          <Link href="/privacy-policy" target="_blank">
            Privacy Policy
          </Link>
          .
        </CheckboxLabel>
      </CheckboxContainer>
      {errors.consent && <span>{errors.consent.message}</span>}
    </div>
  );
};

export default StepSix;
