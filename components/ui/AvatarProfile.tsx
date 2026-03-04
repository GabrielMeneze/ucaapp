import Image from "next/image";

type AvatarProfileProps = {
  src?: string;
  alt: string;
  name: string;
  size?: number;
};

export function AvatarProfile({
  src,
  alt,
  name,
  size = 32,
}: AvatarProfileProps) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  const dimensionClass = `h-${size / 4} w-${size / 4}`;

  if (src) {
    return (
      <div
        className="relative overflow-hidden rounded-full bg-slate-200"
        style={{ width: size, height: size }}
      >
        <Image src={src} alt={alt} fill sizes={`${size}px`} />
      </div>
    );
  }

  return (
    <div
      className={`flex items-center justify-center rounded-full bg-blue-600 text-xs font-semibold text-white ${dimensionClass}`}
      style={{ width: size, height: size }}
    >
      {initials}
    </div>
  );
}

