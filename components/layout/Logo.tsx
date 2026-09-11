import Image from "next/image";
import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center ${className}`} aria-label="Appoint Digital — home">
      <Image
        src="/images/logo.png"
        alt="Appoint Digital"
        width={1774}
        height={887}
        priority
        className="h-10 w-auto object-contain sm:h-11"
      />
    </Link>
  );
}
