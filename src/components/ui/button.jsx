import * as React from "react";
import { cn } from "./utils";

export function Button({ className, variant = "default", asChild, ...props }) {
  const Comp = asChild ? "a" : "button";
  const base =
    "inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50";
  const variants = {
    default: "bg-primary text-white hover:bg-primary/90",
    outline:
      "border border-input bg-transparent hover:bg-accent hover:text-accent-foreground",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  };
  return <Comp className={cn(base, variants[variant], className)} {...props} />;
}
