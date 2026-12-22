import Link from "next/link";

import type {
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

import { cn } from "@/lib/utils";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  href?: string;

  variant?:
    | "primary"
    | "white"
    | "outline";
}

export default function Button({
  children,
  href,
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  const styles = cn(
    "khana-button",

    {
      "khana-button-primary":
        variant === "primary",

      "khana-button-white":
        variant === "white",

      "khana-button-outline":
        variant === "outline",
    },

    className
  );

  if (href && !props.disabled) {
    return (
      <Link
        href={href}
        className={styles}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={styles}
      {...props}
    >
      {children}
    </button>
  );
}