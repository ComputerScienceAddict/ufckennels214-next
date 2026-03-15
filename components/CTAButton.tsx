import Link from "next/link";

type CTAButtonProps = {
  href: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "secondary" | "outline" | "gold";
  className?: string;
};

export function CTAButton({
  href,
  children,
  size = "md",
  variant = "primary",
  className = "",
}: CTAButtonProps) {
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const variantClasses = {
    primary:
      "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/40 hover:scale-105",
    secondary:
      "bg-white text-emerald-700 shadow-lg hover:shadow-xl hover:scale-105",
    outline:
      "border-2 border-white/80 text-white hover:bg-white/10 hover:scale-105",
    gold:
      "bg-gradient-to-r from-amber-400 to-amber-500 text-gray-900 shadow-lg shadow-amber-500/25 hover:shadow-xl hover:shadow-amber-500/40 hover:scale-105",
  };

  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center font-bold rounded-full transition-all duration-300 min-h-[48px] touch-manipulation active:scale-[0.98] ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
