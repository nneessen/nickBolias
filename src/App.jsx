import React, { useRef } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import GlobalStyles from "./styles/GlobalStyles";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import Layout from "./ui/Layout";
import LandingPage from "./pages/LandingPage";
import PrivacyPolicy from "./features/policies/PrivacyPolicy";
import TermsAndConditions from "./features/policies/Terms";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,
    },
  },
});

const App = () => {
  const landingPageRef = useRef(null); // Create ref for LandingPage

  return (
    <>
      <GlobalStyles />
      <Router>
        <Routes>
          <Route
            path="/"
            element={<Layout landingPageRef={landingPageRef} />} // Pass ref to Layout
          >
            <Route
              index
              element={<LandingPage ref={landingPageRef} />} // Pass ref to LandingPage
            />
            <Route path="privacy-policy" element={<PrivacyPolicy />} />
            <Route path="terms-of-service" element={<TermsAndConditions />} />
          </Route>
        </Routes>
      </Router>
    </>
  );
};
export default App;
