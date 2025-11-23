import React, { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import StepOne from "./StepOne";
import StepTwo from "./StepTwo";
import StepThree from "./StepThree";
import StepFour from "./StepFour";
import StepFive from "./StepFive";
import StepSix from "./StepSix";
import StepSeven from "./StepSeven";
import FormContainer from "./FormContainer";
import Button from "../../ui/Button";
import Spinner from "../../ui/Spinner"; // Assuming you have a spinner component
import { AgentProfile } from "../../constants/agentProfile";

const MultiStepForm = () => {
  const methods = useForm();
  const [stepIndex, setStepIndex] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false); // New loading state

  const steps = [
    <StepOne />,
    <StepTwo />,
    <StepThree />,
    <StepFour />,
    <StepFive />,
    <StepSix />,
    <StepSeven agentProfile={AgentProfile} />,
  ];

  const isLastStep = stepIndex === steps.length - 2;

  const handleNext = () => setStepIndex((prev) => prev + 1);
  const handlePrev = () => setStepIndex((prev) => prev - 1);

  const handleSubmit = async (data) => {
    if (isLastStep) {
      setLoading(true); // Set loading to true when starting submission
      try {
        const response = await fetch(
          "https://agencyskeleton.onrender.com/submit",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
          },
        );

        if (response.ok) {
          console.log("Data successfully submitted to the server!");
          setIsSubmitted(true);
          handleNext();
        } else {
          console.error("Failed to submit data to the server.");
        }
      } catch (error) {
        console.error("Error submitting form data:", error);
      } finally {
        setLoading(false); // Stop loading after submission attempt
      }
    } else {
      handleNext();
    }
  };

  return (
    <FormProvider {...methods}>
      <FormContainer>
        <form onSubmit={methods.handleSubmit(handleSubmit)}>
          {loading ? (
            <Spinner /> // Show spinner while loading
          ) : (
            steps[stepIndex]
          )}
          <div style={{ marginTop: "2rem" }}>
            {stepIndex > 0 && stepIndex < steps.length - 1 && (
              <Button variation="secondary" type="button" onClick={handlePrev}>
                Previous
              </Button>
            )}
            {stepIndex < steps.length - 1 && !loading && (
              <Button variation="primary" type="submit">
                {isLastStep ? "Submit" : "Next"}
              </Button>
            )}
          </div>
        </form>
      </FormContainer>
    </FormProvider>
  );
};

export default MultiStepForm;
