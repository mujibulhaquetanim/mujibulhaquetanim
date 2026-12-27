import Image from "next/image";
import { site } from "@/content/site";

export function ProfilePhoto({ size, className = "" }: { size: number; className?: string }) {
  return (
    <Image
      src={site.photo}
      alt={`${site.name}`}
      width={size}
      height={size}
      preload
      className={`profile-photo shrink-0 object-cover ${className}`}
    />
  );
}
