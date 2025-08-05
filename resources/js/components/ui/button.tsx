import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "cursor-pointer font-teachers inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full lg:text-base md:text-sm text-xs font-semibold transition-[color,box-shadow] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground border-0 border-b-3 border-[#9197A1] hover:bg-primary/90",
        primary:
          "bg-[#4C97FF] text-primary-foreground border-1 border-b-3 border-[#1481DC] hover:bg-[#1481DC] hover:border-[#9197A1]",
        destructive:
          "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40",
        outline:
          "border border-input bg-background shadow-xs hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground border-0 border-b-3 border-[#9197A1] hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        student:
          "bg-[#FDEFE0] text-[#F17B00] border-0 border-b-3 border-[#F17B00] hover:bg-[#FDEFE0]/80",
        studentSecondary:
          "bg-[#E2F5E8] text-[#11AB40] border-0 border-b-3 border-[#11AB40] hover:bg-[#E2F5E8]/80",
        primaryOutline:
          "bg-[#1481DC1F] text-[#279CFE] border-0 border-b-3 border-[#279CFE] hover:bg-[#E2F5E8]/80",
        principal:
          "bg-[#FDEFE0] text-[#F17B00] border-1 border-b-3 border-r-3 border-[#F17B00] hover:bg-[#FDEFE0]/80",
      },
      size: {
        default: "h-12 px-6 min-w-24 py-2 has-[>svg]:px-3 text-base",
        sm: "h-8 rounded-md px-3 has-[>svg]:px-2.5 text-sm",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4 text-lg",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }

function Button({ className, variant, size, asChild = false, disabled, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled}
      {...props}
    />
  )
}

export { Button, buttonVariants }
