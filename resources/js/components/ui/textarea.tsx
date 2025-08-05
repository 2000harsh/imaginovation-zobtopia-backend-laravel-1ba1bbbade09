import * as React from "react";
import { cn } from "@/lib/utils";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  icon?: React.ReactNode;
}

function Textarea({ className, icon, ...props }: TextareaProps) {
  return (
    <div className="relative w-full">
      {icon && (
        <span className="absolute top-4 left-0 pl-3 flex items-start pointer-events-none">
          {icon}
        </span>
      )}

      <textarea
        rows={4}
        className={cn(
          "border-input file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground",
          "w-full min-w-0 rounded-md border bg-transparent py-3 px-3 text-base shadow-xs outline-none resize-none",
          "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium text-black",
          "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[1px]",
          "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
          icon ? "pl-10" : "px-3",
          className
        )}
        {...props}
      />
    </div>
  );
}

export { Textarea };
