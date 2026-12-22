import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type ContainerProps =
  HTMLAttributes<HTMLDivElement>;

export default function Container({
  children,
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "khana-container",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}