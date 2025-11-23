// FormContainer.js
import styled from "styled-components";
import Legacy from "./Legacy.png";

const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: var(--color-grey-50);
  padding: 2rem;
`;

const FormWrapper = styled.div`
  max-width: 500px;
  width: 100%;
  background-color: var(--color-grey-0);
  padding: 2rem;
  border-radius: var(--border-radius-md);
  box-shadow: var(--shadow-md);
  text-align: center;
`;

const Logo = styled.img`
  width: 100px;
  margin-bottom: 1.5rem;
`;

const FormHeader = styled.h2`
  font-size: 2.4rem;
  color: var(--color-brand-800);
  margin-bottom: 1.5rem;
`;

const FormContainer = ({ children }) => (
  <Container>
    <FormWrapper>
      <Logo src={Legacy} alt="Legacy Logo" />
      <FormHeader>Get Your Personalized Quote</FormHeader>
      {children}
    </FormWrapper>
  </Container>
);

export default FormContainer;
