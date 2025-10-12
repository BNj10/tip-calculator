import { cn } from '@/lib/util'
import { Slot } from '@radix-ui/react-slot' 
import React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, 
VariantProps<typeof buttonVariants> { 
    asChild?: boolean;
    isActive?: boolean;
 }

const buttonVariants = cva(
    'flex justify-center items-center text-xl rounded-md', 
    {
        variants: {
            variant: {
                dark: 'bg-[var(--green-400)] text-[var(--green-900)] opacity-40 hover:bg-[var(--green-400)] hover:opacity-100',
                primary: 'bg-[var(--green-900)] hover:bg-[var(--green-400)] hover:text-[var(--green-900)]',
            },
            size: {
                default:"h-10 w-full text-base sm:text-lg md:text-xl px-4 sm:px-6",
                sm: "h-8 w-full text-sm sm:text-base px-3 sm:px-5",
            },
        },
        defaultVariants: {
            variant: 'dark',
            size: 'default',
        }
    }
)

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, isActive = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        ref={ref}
        className={cn(
          buttonVariants({ variant, size }),
          isActive ? '!bg-[var(--green-400)] !text-[var(--green-900)]' : '',
          className
        )}
        {...props}
        aria-pressed={isActive}
      />
    );
  }
);
Button.displayName = 'Button';
export { Button, buttonVariants }