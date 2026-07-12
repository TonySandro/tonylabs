import * as React from "react"
import { cn } from "../../lib/utils"

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType
}

const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, as: Component = "div", ...props }, ref) => {
    return (
      <Component
        ref={ref}
        className={cn(
          "mx-auto w-full max-w-[76rem] px-5 sm:px-7 lg:px-10",
          className
        )}
        {...props}
      />
    )
  }
)
Container.displayName = "Container"

export { Container }
