import Link from "next/link";
import { Footer } from "@/components/Closing";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <main id="main" className="shell flex min-h-[80svh] flex-col justify-end pb-16 pt-32">
        <h1 className="type-page">Nothing at this angle</h1>
        <p className="type-lead mt-6 max-w-[36ch]">The page you followed doesn’t exist, or it has moved.</p>
        <div className="mt-10"><Link href="/work" className="btn">See our work</Link></div>
      </main>
      <Footer cta={false} />
    </>
  );
}
