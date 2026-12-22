import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const MotionLink = motion.create(Link);

const variants = {
  gold: "bg-gold-gradient text-navy-darker shadow-sm",
  outline: "border border-gold text-white hover:bg-white/5",
  navy: "bg-navy text-white hover:bg-navy-lighter",
};

const interaction = {
  whileHover: { y: -2, filter: "brightness(1.06)" },
  whileTap: { scale: 0.98 },
  transition: { duration: 0.18 },
};

export default function Button({
  variant = "gold",
  to,
  href,
  arrow = false,
  className = "",
  children,
  type = "button",
  ...props
}) {
  const classes = `inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] px-5 py-3 text-sm font-semibold transition-colors ${variants[variant] ?? variants.gold} ${className}`;
  const content = (
    <>
      {children}
      {arrow && <ArrowRight aria-hidden="true" size={16} />}
    </>
  );

  if (to) {
    return (
      <MotionLink to={to} className={classes} {...interaction} {...props}>
        {content}
      </MotionLink>
    );
  }

  if (href) {
    return (
      <motion.a href={href} className={classes} {...interaction} {...props}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      className={classes}
      {...interaction}
      {...props}
    >
      {content}
    </motion.button>
  );
}
