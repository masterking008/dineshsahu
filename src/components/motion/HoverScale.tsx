import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";

interface HoverScaleProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  className?: string;
  scale?: number;
  lift?: number;
}

const HoverScale = ({
  children,
  className = "",
  scale = 1.02,
  lift = -4,
  ...props
}: HoverScaleProps) => {
  return (
    <motion.div
      whileHover={{
        scale,
        y: lift,
        transition: { duration: 0.3, ease: [0.25, 0.4, 0.25, 1] },
      }}
      whileTap={{ scale: 0.98 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default HoverScale;
