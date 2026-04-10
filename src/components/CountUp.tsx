import React, { useEffect, useState } from "react";
import { useMotionValue, useSpring, useTransform, animate } from "motion/react";

interface CountUpProps {
  to: number;
  from?: number;
  duration?: number;
  delay?: number;
  formatter?: (value: number) => string;
  className?: string;
}

const defaultFormatter = (val: number) => Math.floor(val).toLocaleString();

const CountUp: React.FC<CountUpProps> = ({
  to,
  from = 0,
  duration = 2,
  delay = 0,
  formatter,
  className,
}) => {
  const count = useMotionValue(from);
  const [displayValue, setDisplayValue] = useState(
    formatter ? formatter(from) : defaultFormatter(from)
  );

  useEffect(() => {
    const activeFormatter = formatter || defaultFormatter;
    const controls = animate(count, to, {
      duration,
      delay,
      ease: "easeOut",
      onUpdate: (latest) => setDisplayValue(activeFormatter(latest)),
    });

    return () => controls.stop();
  }, [to, from, duration, delay, count, formatter]);

  return <span className={className}>{displayValue}</span>;
};

export default CountUp;
