import { cn } from '@/lib/util'
import { Slot } from '@radix-ui/react-slot' 
import React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, 
VariantProps<typeof buttonVariants> { asChild?: boolean }

const buttonVariants = cva(
    'flex justify-center items-center text-xl rounded-md text-xl', 
    {
        variants: {
            variant: {
                dark: 'bg-[var(--green-400)] text-[var(--green-900)] opacity-40 hover:bg-[var(--green-400)] hover:opacity-100',
                primary: '',
                secondary: 'bg-[var(--green-900)] hover:bg-[var(--green-400)] hover:text-[var(--green-900)]',
            },
            size: {
                default: 'h-10 w-40 px-45',
                sm: 'h-10 w-25 px-10 py-5',
            },
        },
        defaultVariants: {
            variant: 'dark',
            size: 'default',
        }
    }
)

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>( ({ 
    className, variant, size, asChild = false, ...props }, ref) => { const Comp = asChild ? Slot : 'button' 
    return <Comp ref={ref} className={cn(buttonVariants({ variant, size, className 
}))} {...props} /> }, ) 

Button.displayName = 'Button' 
export { Button, buttonVariants }