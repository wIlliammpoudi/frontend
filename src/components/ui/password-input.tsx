import { EyeClosedIcon, EyeIcon, Lock } from "lucide-react";
import { Input } from "./input";
import { useState } from "react";
import { cn } from "@/lib/utils";

type ShowPasswordIconProps = {
    isVisible: boolean
}
const ShowPasswordIcon = ({ isVisible }: ShowPasswordIconProps) => {
    return isVisible ? (
        <EyeIcon className="w-4 h-4" />
    ) : (
        <EyeClosedIcon className="w-4 h-4" />
    )
}

export function PasswordInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
   const [showPassword, setShowPassword] = useState(false)

    return (
    <div className={cn(
        "file:text-foreground items-center justify-center selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex w-full min-w-0 rounded-md border bg-transparent px-3 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
    )}>
      <Lock className="block text-sm font-medium text-gray-400" />
      <Input
        className={cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-transparent selection:text-primary-foreground dark:bg-transparent border-none flex w-full min-w-0 rounded-md bg-transparent px-3 py-1 text-base shadow-none transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-0 focus-visible:ring-0",
        "aria-invalid:ring-0 dark:aria-invalid:ring-0 aria-invalid:border-none",
        )}
        type={showPassword ? "text" : "password"}
        placeholder="••••••••"
        {...props}
      />
      <div onClick={() => setShowPassword(!showPassword)}>
        <ShowPasswordIcon isVisible={showPassword} />
      </div>
    </div>
  )
}
