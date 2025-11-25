import React from "react";

import { ButtonProps } from "@/type";
  
// export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
//   ({ className, variant = "default", size = "default", ...props }, ref) => (
//     <button
//       ref={ref}
//       className={cn(
//         clsx(
//           "inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition focus-visible:outline-none focus-visible:ring-1 disabled:pointer-events-none disabled:opacity-50",
//           {
//             "bg-primary text-primary-foreground hover:bg-primary/90":
//               variant === "default",
//             "bg-secondary text-secondary-foreground hover:bg-secondary/80":
//               variant === "secondary",
//             "text-primary underline-offset-4 hover:underline":
//               variant === "link",
//             "border border-input bg-background hover:bg-accent hover:text-accent-foreground":
//               variant === "outline",
//           },
//           {
//             "h-10 px-4 py-2": size === "default",
//             "h-9 rounded-md px-3": size === "sm",
//             "h-11 rounded-md px-8": size === "lg",
//             "h-10 w-10": size === "icon",
//           }
//         ),
//         className
//       )}
//       {...props}
//     />
//   )
// );

// Button.displayName = "Button";
export default function Button({ children, ...props }: ButtonProps) {
    return (
      <button
        {...props}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        {children}
      </button>
    );
  }