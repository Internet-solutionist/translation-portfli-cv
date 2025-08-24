import * as React from "react";
import { cn } from "./utils";

export function Badge({ className, variant = "default", ...props }) {
  const variants = {
    default: "bg-primary text-white",
    secondary: "bg-secondary text-secondary-foreground",
    outline: "border border-input text-foreground",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
