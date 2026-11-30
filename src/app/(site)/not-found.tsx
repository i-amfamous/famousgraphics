import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-shell flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="heading-font text-7xl font-bold text-gold/30">404</p>
      <h1 className="heading-font mt-4 text-3xl font-bold text-white">Nothing here yet</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
        The page or design you are looking for may have moved. Explore the portfolio instead.
      </p>
      <Link href="/portfolio" className="gold-button mt-8">
        <ArrowLeft className="size-4" />
        Browse the portfolio
      </Link>
    </div>
  );
}
