import { FormProvider } from "react-hook-form";
import MotionCard from "../../ui/MotionCard";
import MultiStepForm from "../forms/MultiStepForm";

const GetQuoteSection = ({ quoteRef }) => {
  return (
    <div ref={quoteRef} id="quote">
      <MotionCard>
        <FormProvider>
          <MultiStepForm />
        </FormProvider>
      </MotionCard>
    </div>
  );
};

export default GetQuoteSection;
