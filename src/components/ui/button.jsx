import * as React from "react"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? "span" : "button"
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  )
})
Button.displayName = "Button"

// Specialized button components for Cluvion landing page
export const PrimaryButton = React.forwardRef(({ children, className, ...props }, ref) => {
  return (
    <button 
      ref={ref}
      className={cn(
        "text-base md:text-lg font-semibold px-6 py-3 rounded-2xl",
        "bg-blue-600 text-white hover:bg-blue-700 transition-colors",
        "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2",
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
})
PrimaryButton.displayName = "PrimaryButton"

export const SecondaryButton = React.forwardRef(({ children, className, ...props }, ref) => {
  return (
    <button 
      ref={ref}
      className={cn(
        "text-sm md:text-base px-5 py-2 rounded-xl",
        "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 transition-colors",
        "focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2",
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
})
SecondaryButton.displayName = "SecondaryButton"

export { Button, buttonVariants }
