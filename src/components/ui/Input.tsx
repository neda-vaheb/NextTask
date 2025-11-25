import React from "react";
import { InputProps } from "@/type";

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, ...props }, ref) => {
    return (
      <div>
        <label className="block mb-1">{label}</label>
        <div className="relative">
          <input
            ref={ref} 
            className="border border-gray-400 rounded w-full"
            {...props}
          />
          {icon && <span>{icon}</span>}
        </div>
        {error && <p className="text-red-500 p-2 text-sm">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
