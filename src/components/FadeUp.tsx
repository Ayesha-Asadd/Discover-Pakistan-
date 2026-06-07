import React from "react";

declare const require: any;
let MotionDiv: any = null;
try {
  const fm = require("framer-motion");
  MotionDiv = fm?.motion?.div ?? null;
} catch (e) {
  MotionDiv = null;
}

type FadeUpProps = {
  children: React.ReactNode;
  delay?: number;
};

const FadeUp = ({ children, delay = 0 }: FadeUpProps) => {
  if (!MotionDiv) {
    return <div>{children}</div>;
  }

  const Motion = MotionDiv as any;
  return (
    <Motion
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 0.8,
        delay: delay,
        ease: [0.16, 1, 0.3, 1], // Premium cinematic ease-out
      }}
    >
      {children}
    </Motion>
  );
};

export default FadeUp;