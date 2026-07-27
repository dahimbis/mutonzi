import Link from "next/link";
import { Hero } from "@/components/landing/Hero";
import { CategoryGrid } from "@/components/landing/CategoryGrid";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { SamplePreview } from "@/components/landing/SamplePreview";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <CategoryGrid />
      <HowItWorks />
      <SamplePreview />

      {/* Final CTA */}
      <section className="py-20 px-4 text-center bg-gradient-to-b from-background to-primary/5">
        <h2 className="text-3xl font-bold mb-4">Ready to explore?</h2>
        <p className="text-muted text-lg mb-8 max-w-md mx-auto">
          Upload a photo and discover the fascinating story behind any building or object.
        </p>
        <Link
          href="/create"
          className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-primary-dark transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4v16m8-8H4"
            />
          </svg>
          Start Your First Story
        </Link>
      </section>
    </div>
  );
}
