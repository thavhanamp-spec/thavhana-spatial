import Link from "next/link";

interface ButtonProps {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}

export default function Button({
  href = "#",
  children,
  variant = "primary",
}: ButtonProps) {
  const primary =
    "bg-emerald-700 text-white hover:bg-emerald-800 shadow-lg hover:shadow-xl";

  const secondary =
    "border border-slate-300 bg-white text-slate-800 hover:bg-slate-100";

  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-xl px-8 py-4 font-semibold transition-all duration-300 ${
        variant === "primary" ? primary : secondary
      }`}
    >
      {children}
    </Link>
  );
}