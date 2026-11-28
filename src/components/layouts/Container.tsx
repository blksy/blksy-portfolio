import type { ComponentPropsWithoutRef } from "react";

import { cn } from "../../utils/cn";

type ContainerProps = ComponentPropsWithoutRef<"div">;

function Container({ children, className, ...rest }: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

export default Container;
