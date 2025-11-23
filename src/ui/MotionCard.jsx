import React from "react";
import { motion } from "framer-motion";

const MotionCard = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }} // Initial state (before scrolling into view)
      whileInView={{ opacity: 1, y: 0 }} // Final state (after scrolling into view)
      viewport={{ once: true }} // Animation triggers once when in view
      transition={{ duration: 1.5, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

export default MotionCard;
