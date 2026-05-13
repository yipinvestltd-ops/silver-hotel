interface SectionHeadingProps {
  label: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  center = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-14 ${center ? "text-center" : ""}`}>
      <p className={`section-label mb-4 ${light ? "text-gold/80" : "text-gold"}`}>{label}</p>
      <h2
        className={`font-playfair text-3xl md:text-4xl lg:text-5xl leading-tight ${
          light ? "text-white" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      <div className={`w-14 h-0.5 bg-gold mt-5 ${center ? "mx-auto" : ""}`} />
      {subtitle && (
        <p
          className={`mt-5 text-sm md:text-base leading-relaxed font-poppins max-w-xl ${
            center ? "mx-auto" : ""
          } ${light ? "text-white/60" : "text-charcoal/60"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
