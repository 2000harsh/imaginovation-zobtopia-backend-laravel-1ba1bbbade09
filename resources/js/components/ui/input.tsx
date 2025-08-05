import * as React from "react";
import { cn } from "@/lib/utils";
import { Eye, EyeOff } from "lucide-react";
import Images from '@/themes';


interface InputProps extends React.ComponentProps<"input"> {
  icon?: React.ReactNode;
  toggleable?: boolean;
}

function Input({ className, type = "text", icon, toggleable = false, ...props }: InputProps) {
  const [show, setShow] = React.useState(false);
  const isPassword = type === "password";

  return (
    <div className="relative w-full">
      {icon && (
        <span className="absolute inset-y-0 left-0 pl-[1.125rem] flex items-center pointer-events-none">
          {icon}
        </span>
      )}

      <input
        type={isPassword && show ? "text" : type}
        data-slot="input"
        className={cn(
          "border-input file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground",
          "flex h-9 w-full min-w-0 rounded-md border bg-transparent py-1 text-base shadow-xs transition-[color,box-shadow] outline-none",
          "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium text-black",
          "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[1px]",
          "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
          icon ? "pl-13" : "px-3",
          toggleable && isPassword ? "pr-10" : "",
          className
        )}
        {...props}
      />

      {toggleable && isPassword && (
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700 focus:outline-none"
        >
          {show ? <img src={Images.eyeClose} /> : <img src={Images.eyeOpen} />}
        </button>
      )}
    </div>
  );
}

export { Input };