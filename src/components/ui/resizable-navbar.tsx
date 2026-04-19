"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useRef, useState } from "react";

export const Navbar = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > 50);
  });

  return (
    <motion.div
      ref={ref}
      className={cn("fixed inset-x-0 top-0 z-50 w-full", className)}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(child as React.ReactElement<{ visible?: boolean }>, { visible })
          : child
      )}
    </motion.div>
  );
};

export const NavBody = ({
  children,
  className,
  visible,
}: {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}) => {
  return (
    <div
      className={cn(
        "hidden md:flex items-center justify-between px-8 max-w-5xl mx-auto rounded-2xl mt-4 py-4 transition-all duration-300",
        visible
          ? "bg-background/80 backdrop-blur-xl shadow-soft border border-white/30"
          : "bg-transparent border border-transparent",
        className
      )}
    >
      {children}
    </div>
  );
};

export const NavItems = ({
  items,
  className,
}: {
  items: { name: string; link: string }[];
  className?: string;
}) => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className={cn("flex items-center gap-8", className)}>
      {items.map((item, idx) => (
        <a
          key={item.name}
          href={item.link}
          onMouseEnter={() => setHovered(idx)}
          onMouseLeave={() => setHovered(null)}
          className="relative text-body-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
        >
          {hovered === idx && (
            <motion.span
              layoutId="nav-hover"
              className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
          )}
          {item.name}
        </a>
      ))}
    </div>
  );
};

export const NavbarLogo = ({ className }: { className?: string }) => (
  <a
    href="#"
    className={cn(
      "font-display text-xl font-bold text-foreground hover:text-primary transition-colors tracking-tight",
      className
    )}
  >
    DS
  </a>
);

export const NavbarButton = ({
  children,
  variant = "primary",
  className,
  onClick,
  asChild,
  href,
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  onClick?: () => void;
  asChild?: boolean;
  href?: string;
}) => {
  const base =
    "inline-flex items-center justify-center rounded-xl text-caption font-medium transition-all duration-300 h-10 px-5";
  const variants = {
    primary: "bg-foreground text-white hover:bg-foreground/90 shadow-sm",
    secondary: "border border-border bg-transparent text-foreground hover:bg-secondary",
  };

  if (href) {
    return (
      <a href={href} className={cn(base, variants[variant], className)} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <button className={cn(base, variants[variant], className)} onClick={onClick}>
      {children}
    </button>
  );
};

export const MobileNav = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}) => (
  <div className={cn("flex md:hidden flex-col px-6 py-4 bg-background/95 backdrop-blur-xl border-b border-border", className)}>
    {children}
  </div>
);

export const MobileNavHeader = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={cn("flex items-center justify-between", className)}>{children}</div>
);

export const MobileNavToggle = ({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) => (
  <button onClick={onClick} className="p-2 text-foreground" aria-label="Toggle menu">
    <motion.div animate={isOpen ? "open" : "closed"} className="flex flex-col gap-1.5 w-6">
      <motion.span
        variants={{ open: { rotate: 45, y: 8 }, closed: { rotate: 0, y: 0 } }}
        className="block h-0.5 w-full bg-foreground rounded-full origin-center"
      />
      <motion.span
        variants={{ open: { opacity: 0 }, closed: { opacity: 1 } }}
        className="block h-0.5 w-full bg-foreground rounded-full"
      />
      <motion.span
        variants={{ open: { rotate: -45, y: -8 }, closed: { rotate: 0, y: 0 } }}
        className="block h-0.5 w-full bg-foreground rounded-full origin-center"
      />
    </motion.div>
  </button>
);

export const MobileNavMenu = ({
  children,
  isOpen,
  onClose,
  className,
}: {
  children: React.ReactNode;
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: "auto" }}
        exit={{ opacity: 0, height: 0 }}
        transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
        className={cn("flex flex-col gap-4 pt-4 pb-2", className)}
      >
        {children}
      </motion.div>
    )}
  </AnimatePresence>
);
