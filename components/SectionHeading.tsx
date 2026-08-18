import React from "react";

interface SectionHeadingProps {
  subtitle: string;
  title: string;
  description?: string;
  centered?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  subtitle,
  title,
  description,
  centered = true,
  className = ""
}) => {
  return (
    <div
      className={`max-w-3xl ${
        centered ? "mx-auto text-center" : "text-left"
      } ${className}`}
    >
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/20 bg-amber-500/5 mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
        <span className="text-xs uppercase tracking-widest text-amber-400/90 font-medium">
          {subtitle}
        </span>
      </div>
      <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl tracking-tight text-stone-100 font-normal">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-stone-400 text-base sm:text-lg leading-relaxed font-light">
          {description}
        </p>
      )}
    </div>
  );
};
