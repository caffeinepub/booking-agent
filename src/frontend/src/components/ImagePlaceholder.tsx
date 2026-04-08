interface ImagePlaceholderProps {
  label?: string;
  className?: string;
  aspectRatio?: "16/9" | "4/3" | "1/1" | "3/2" | "3/1";
  variant?: "dark" | "light";
  width?: string;
  height?: string;
  src?: string;
  alt?: string;
}

export function ImagePlaceholder({
  label = "Add Image",
  className = "",
  aspectRatio,
  variant = "dark",
  width,
  height,
  src,
  alt,
}: ImagePlaceholderProps) {
  const isDark = variant === "dark";

  const aspectClass =
    aspectRatio === "16/9"
      ? "aspect-video"
      : aspectRatio === "4/3"
        ? "aspect-[4/3]"
        : aspectRatio === "1/1"
          ? "aspect-square"
          : aspectRatio === "3/2"
            ? "aspect-[3/2]"
            : aspectRatio === "3/1"
              ? "aspect-[3/1]"
              : "";

  const sizeStyle: React.CSSProperties = {};
  if (width) sizeStyle.width = width;
  if (height) sizeStyle.height = height;

  // When src is provided, render a real image
  if (src) {
    return (
      <div
        className={`${aspectClass} relative overflow-hidden w-full ${className}`}
        style={sizeStyle}
      >
        <img
          src={src}
          alt={alt ?? label}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`
        ${aspectClass}
        ${isDark ? "bg-[#1a1f2e] border-[#A1A1AA]/20" : "bg-[#EEEEF3] border-[#A1A1AA]/30"}
        border-2 border-dashed rounded-2xl
        flex flex-col items-center justify-center gap-3
        w-full overflow-hidden
        ${className}
      `}
      style={sizeStyle}
      role="img"
      aria-label={label}
    >
      {/* Photo/mountain SVG icon */}
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={isDark ? "text-[#A1A1AA]/40" : "text-[#A1A1AA]/60"}
      >
        <rect
          x="4"
          y="8"
          width="32"
          height="24"
          rx="3"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <circle
          cx="14"
          cy="16"
          r="3"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M4 28l8-7 5 5 5-6 10 9"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      <span
        className={`text-xs font-medium tracking-wide uppercase ${
          isDark ? "text-[#A1A1AA]/50" : "text-[#A1A1AA]/70"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
