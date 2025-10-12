import { cn } from "@/lib/util";
import React from "react";
import { cva, type VariantProps } from "class-variance-authority";

interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement>,
    VariantProps<typeof inputVariants> {
  label?: string;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

const inputVariants = cva(
  "rounded-lg font-bold text-2xl transition outline-none border-2 border-transparent focus:border-[var(--green-400)] text-right",
  {
    variants: {
      variant: {
        primary: "bg-[var(--grey-200)] text-[var(--green-900)]",
        danger: "border-red-500 text-red-500 focus:border-red-500",
      },
        inputSize: {
        default: "h-12 w-full",
        sm: "h-10 px-4 text-lg",
      },
    },
    defaultVariants: {
      variant: "primary",
      inputSize: "default",
    },
  }
);

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    { className, variant, inputSize, label, iconLeft, ...props },
    ref
  ) => {
    return (
      <div className={cn("w-full", className)}>
        {label && (
          <label className="block text-sm font-bold text-[var(--grey-500)] mb-2">
            {label}
          </label>
        )}

        <div className="flex items-center gap-3">
          {iconLeft && (
            <span className="flex items-center justify-center w-10 h-10 text-[var(--grey-500)]">
              {iconLeft}
            </span>
          )}

            <input
                ref={ref}
                {...props}
                className={cn(
                inputVariants({ variant, inputSize }),
                "flex-1 px-4 placeholder:text-[var(--grey-500)] placeholder:opacity-100 focus:placeholder-opacity-0 transition-opacity",
                )}
            />
        </div>
      </div>
    );
  }
);

Input.displayName = "Input";
export { Input, inputVariants };
