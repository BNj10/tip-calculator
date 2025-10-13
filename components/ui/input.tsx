import { cn } from "@/lib/util";
import React from "react";
import { cva, type VariantProps } from "class-variance-authority";

interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement>,
    VariantProps<typeof inputVariants> {
  label?: string;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  error?: string;
}

const inputVariants = cva(

  "rounded-lg font-bold transition outline-none border-transparent border-2 focus:border-[var(--green-400)] text-right px-2",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--grey-200)] text-[var(--green-900)] placeholder:text-[var(--grey-500)]",
        secondary:
          "bg-[var(--grey-200)] text-[var(--green-900)] placeholder:text-[var(--grey-500)] placeholder:text-center",
        danger:
          "border-red-500 text-[var(--green-900)] bg-[var(--grey-200)] focus:border-red-500 placeholder:text-[var(--grey-200)]",
      },
      inputSize: {
        sm: "h-12 w-[100px] text-lg", 
        default: "h-10 w-full text-xl px-4", 
      },
    },
    defaultVariants: {
      variant: "primary",
      inputSize: "default", 
    },
  }
);

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, variant, inputSize, label, iconLeft, error, ...props }, ref) => {
    return (
      <div className={cn("w-full", className)}>
        {(label || error) && (
          <div className="flex justify-between mb-2">
            {label && (
              <label className="text-sm font-bold text-[var(--grey-500)]">
                {label}
              </label>
            )}
            {error && (
              <span className="text-sm text-red-500 font-bold">
                {error}
              </span>
            )}
          </div>
        )}

        <div className="relative flex items-center">
          {iconLeft && (
            <div className="absolute left-3 text-gray-400 flex items-center pointer-events-none">
              {iconLeft}
            </div>
          )}

          <input
            ref={ref}
            {...props}
            className={cn(
              inputVariants({ variant, inputSize }),
              "flex-1 placeholder:opacity-100 focus:placeholder-opacity-0 transition-opacity",
              iconLeft ? "pl-10" : ""
            )}
          />
        </div>
      </div>
    );
  }
);

Input.displayName = "Input";
export { Input, inputVariants };
