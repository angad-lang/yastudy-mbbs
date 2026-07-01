// components/NavButton.tsx
"use client";

import React from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface ButtonProps {
  as?: "button" | "link";
  href?: string;
  onClick?: () => void;

  text?: string;
  icon?: any;
  iconColor?: string;

  startIcon?: any;          // left icon
  endIcon?: any; 


  bg?: string;
  textColor?: string;
  border?: string;

  size?: "sm" | "md" | "lg";
  rounded?: "sm" | "md" | "lg" | "full"; // NEW but optional
  className?: string;

  children?: React.ReactNode; // for JSX content
  target?: string;            // for external links
  rel?: string; 

 type?: "button" | "submit" | "reset";  // NEW
  disabled?: boolean;

  
}

const sizeClasses = {
  sm: "px-3 py-1 text-sm h-8",
  md: "px-3 py-1.5 text-sm h-9",
  lg: "px-4 py-2 text-base h-10",
};

// NEW: only applied if you pass rounded
const roundedClasses: Record<NonNullable<ButtonProps["rounded"]>, string> = {
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  full: "rounded-full", // pill style [web:32][web:53]
};

const Button: React.FC<ButtonProps> = ({
  as = "button",
  href = "#",
  onClick,
  text,
  startIcon,
  endIcon,
  iconColor = "",
  bg = "bg-white",
  textColor = "text-deepblue",
  border = "",
  size = "md",
  rounded,
  className = "",
  children,
  target,
  rel,
  type = "button",
  disabled = false,
}) => {
  const base =
    `inline-flex items-center justify-center gap-2 transition ` +
    `${sizeClasses[size]} ${bg} ${textColor} ${border} ` +
    (rounded ? `${roundedClasses[rounded]} ` : "rounded-md ") +
    className;

  const renderIcon = (icon: any) =>
    icon &&
    (typeof icon === "object" && "iconName" in icon ? (
      <FontAwesomeIcon
        icon={icon as any}
        className={`w-4 h-4 ${iconColor || "text-current"}`}
      />
    ) : (
      icon
    ));

  const defaultContent = (
    <>
      {renderIcon(startIcon)}
      {text && <span className="whitespace-nowrap">{text}</span>}
      {renderIcon(endIcon)}
    </>
  );

  const content = children ?? defaultContent;

  if (as === "link") {
    // target/rel are useful for external links or _blank
    return (
      <Link href={href} target={target} rel={rel} className={base}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={base}>
      {content}
    </button>
  );
};


export default Button;
