import cardImage1 from "../../assets/images/cardImage1.jpg";
import Card from "../../ui/Card";
import Button from "../../ui/Button";
import MotionCard from "../../ui/MotionCard";

const PrimarySection = ({ handleScrollToQuote, homeRef }) => {
  return (
    <div ref={homeRef} id="home">
      <MotionCard>
        <Card
          imageSrc={cardImage1}
          title="Protect Your Home and Family with Mortgage Protection"
          description="Your home is your most valuable asset. Ensure your family is protected with specialized mortgage protection plans. In the event of the unexpected, we offer plans that provide peace of mind by covering mortgage payments, allowing your loved ones to stay secure in their home."
          imageLeft={false}
          width="100%"
          height="600px"
          bgColor="green"
          textColor="white"
        >
          <Button variation="primary" onClick={handleScrollToQuote}>
            Secure Your Home – Get a Quote Now
          </Button>
        </Card>
      </MotionCard>
    </div>
  );
};

export default PrimarySection;
