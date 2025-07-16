
import React from "react";
import { Database } from "lucide-react";
interface LogoProps {
  size?: "sm" | "md" | "lg";
  variant?: "default" | "white" | "dark";
}
const Logo: React.FC<LogoProps> = ({
  size = "md",
  variant = "default"
}) => {
  const sizeClasses = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-4xl"
  };
  const colorClasses = {
    default: "text-blue-600",
    white: "text-white",
    dark: "text-gray-800"
  };
  return <div className={`flex items-center gap-2 font-bold ${sizeClasses[size]}`}>
      <Database className={`${colorClasses[variant]} animate-pulse-slow`} size={size === "lg" ? 40 : size === "md" ? 28 : 20} />
      <span className={colorClasses[variant]}>GRTH</span>
    </div>;
};
export default Logo;
