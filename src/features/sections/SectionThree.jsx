import Button from "../../ui/Button";
import Card from "../../ui/Card";
import MotionCard from "../../ui/MotionCard";
import cardImage2 from "../../assets/images/cardImage2.jpg";

const SectionThree = ({ handleScrollToQuote }) => {
  const description =
    "Whenever you are ready, we compare quotes to find you the guaranteed best prices.";

  const title = "Comparing over 30 A to A+ rated companies";

  return (
    <MotionCard>
      <Card
        imageSrc={cardImage2}
        title={title}
        description={description}
        imageLeft={true}
        width="100%"
        height="600px"
        bgColor="blue"
        textColor="white"
        onButtonClick={handleScrollToQuote}
      >
        <Button variation="green" onClick={handleScrollToQuote}>
          Get a Quote
        </Button>
      </Card>
    </MotionCard>
  );
};

export default SectionThree;
