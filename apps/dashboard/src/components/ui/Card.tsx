import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
}

export function Card({ children, className, title }: CardProps) {
  return (
    <div className={cn("glass rounded-xl p-6 transition-all hover:bg-slate-800/40", className)}>
      {title && (
        <h3 className="text-xl font-semibold mb-4 text-cyan-400 neon-text">{title}</h3>
      )}
      {children}
    </div>
  );
}
