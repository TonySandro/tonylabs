import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../lib/utils"

const sectionVariants = cva("w-full", {
  variants: {
    padding: {
      default: "py-14 md:py-20 lg:py-24",
      sm: "py-8 md:py-12",
      lg: "py-20 md:py-28 lg:py-32",
      none: "py-0",
    },
  },
  defaultVariants: {
    padding: "default",
  },
})

export interface SectionProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof sectionVariants> {}

const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, padding, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn(sectionVariants({ padding, className }))}
        {...props}
      />
    )
  }
)
Section.displayName = "Section"

export { Section, sectionVariants }
