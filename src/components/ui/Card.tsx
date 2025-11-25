import clsx from "clsx";
import * as React from "react";

export const Card: React.FC<React.ComponentProps<"div">> = ({ className, ...props }) => {
  return <div data-slot="card" className={clsx("bg-card text-card-foreground flex flex-col gap-2 rounded-xl border border-light py-6 shadow-sm", className)} {...props} />;
};

