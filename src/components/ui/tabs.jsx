import * as React from "react";
import { cn } from "./utils";

export function Tabs({ value, onValueChange, children }) {
  return <div>{React.Children.map(children, (child) =>
    React.cloneElement(child, { value, onValueChange })
  )}</div>;
}

export function TabsList({ children, className }) {
  return (
    <div className={cn("flex gap-2 border-b", className)}>
      {children}
    </div>
  );
}

export function TabsTrigger({ children, value, onValueChange }) {
  const active = children === value;
  return (
    <button
      onClick={() => onValueChange(children)}
      className={cn(
        "px-3 py-2 text-sm",
        children === value
          ? "border-b-2 border-primary font-medium"
          : "text-muted-foreground"
      )}
    >
      {children}
    </button>
  );
}

export function TabsContent({ children, value, className }) {
  return <div className={cn("mt-4", className)}>{children}</div>;
}
