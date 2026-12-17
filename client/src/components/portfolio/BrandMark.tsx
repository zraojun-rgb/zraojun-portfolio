import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  url: string;
  fallback: string;
  alt: string;
  className?: string;
  imageClassName?: string;
}

const BrandMark = ({
  url,
  fallback,
  alt,
  className,
  imageClassName,
}: BrandMarkProps) => {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-current/10 bg-white",
        className,
      )}
    >
      {url ? (
        <Image
          src={url}
          alt={alt}
          width={56}
          height={56}
          className={cn("h-full w-full object-contain p-2", imageClassName)}
        />
      ) : (
        <span className="px-2 text-center text-xs font-bold tracking-tight text-[#123638]">
          {fallback}
        </span>
      )}
    </div>
  );
};

export default BrandMark;
