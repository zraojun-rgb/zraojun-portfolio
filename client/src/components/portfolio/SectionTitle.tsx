interface SectionTitleProps {
  eyebrow: string;
  title: string;
  description?: string;
  inverse?: boolean;
}

const SectionTitle = ({
  eyebrow,
  title,
  description,
  inverse = false,
}: SectionTitleProps) => {
  return (
    <div className="mb-10 max-w-3xl md:mb-14">
      <div
        className={`mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] ${
          inverse ? "text-[#c7f46b]" : "text-[#37736d]"
        }`}
      >
        <span className="h-px w-8 bg-current" />
        {eyebrow}
      </div>
      <h2
        className={`text-3xl font-black leading-tight tracking-[-0.04em] md:text-5xl ${
          inverse ? "text-white" : "text-[#123638]"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 max-w-2xl text-base leading-8 md:text-lg ${
            inverse ? "text-white/65" : "text-[#4c6665]"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
};

export default SectionTitle;
