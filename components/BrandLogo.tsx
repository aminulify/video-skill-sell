import Image from "next/image";
import { site } from "@/lib/site";

// লোগো হিসেবে গোল প্রোফাইল ছবি — ঘুরন্ত গ্রেডিয়েন্ট রিংসহ
export default function BrandLogo({ size = 40 }: { size?: number }) {
  return (
    <span className="relative inline-block shrink-0 rounded-full" style={{ width: size, height: size }}>
      <span className="absolute -inset-[2px] animate-[spin_6s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,#a855f7,#ec4899,#fb923c,#22d3ee,#a855f7)] shadow-[0_0_16px_rgba(217,70,239,0.45)]" />
      <span className="relative block h-full w-full overflow-hidden rounded-full border-2 border-ink bg-zinc-200">
        <Image
          src={site.ownerPhoto}
          alt={site.ownerName}
          fill
          sizes={`${size * 2}px`}
          className="scale-125 object-cover object-[50%_22%] transition-transform duration-500 group-hover:scale-[1.4]"
        />
      </span>
    </span>
  );
}
