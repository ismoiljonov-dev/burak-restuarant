import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const StatCounter = ({ value, suffix = "", label }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);

  const numericPart = parseInt(String(value).replace(/\D/g, ""), 10) || 0;
  const hasPlus = String(value).includes("+");

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 1400;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(numericPart * eased);
      setDisplay(start);
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [isInView, numericPart]);

  return (
    <motion.div
      ref={ref}
      className="stat-item hover-lift"
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <h1>
        {display}
        {hasPlus ? "+" : ""}
        {suffix}
      </h1>
      <p>{label}</p>
    </motion.div>
  );
};

export default StatCounter;
