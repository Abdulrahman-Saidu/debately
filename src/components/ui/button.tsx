import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-semibold cursor-pointer transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-primary-500 text-primary-foreground shadow-sm hover:bg-primary-400 active:bg-primary-700",
        secondary:
          "bg-elevated text-foreground border border-border-strong hover:bg-primary-900/40",
        ghost: "text-muted-foreground hover:bg-elevated hover:text-foreground",
        danger: "bg-danger text-foreground hover:opacity-90",
        link: "text-brand-text underline-offset-4 hover:underline",
        // shadcn aliases kept so internal ui primitives keep working
        default:
          "bg-primary-500 text-primary-foreground shadow-sm hover:bg-primary-400 active:bg-primary-700",
        destructive: "bg-danger text-foreground hover:opacity-90",
        outline: "border border-border-strong bg-surface hover:bg-elevated",
      },
      size: {
        sm: "h-9 px-3 text-[12px] [&_svg]:size-4",
        md: "min-h-11 px-4 text-[14px] [&_svg]:size-5",
        lg: "min-h-12 px-6 text-[16px] [&_svg]:size-6",
        icon: "size-11 [&_svg]:size-5",
        default: "min-h-11 px-4 text-[14px] [&_svg]:size-5",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
