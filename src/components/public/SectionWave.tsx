type SectionWaveProps = {
  className?: string;
  flip?: boolean;
};

export default function SectionWave({
  className = "text-[#183629]",
  flip = false,
}: SectionWaveProps) {
  return (
    <div
      className={`pointer-events-none w-full overflow-hidden leading-none ${
        flip ? "rotate-180" : ""
      }`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className={`block h-10 w-full sm:h-14 md:h-16 ${className}`}
      >
        <path
          d="M0 36C240 88 480 88 720 44C960 0 1200 12 1440 52V96H0V36Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}