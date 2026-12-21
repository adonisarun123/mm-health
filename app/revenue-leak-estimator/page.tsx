import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import Link from "next/link";
import { LeakEstimator } from "@/components/LeakEstimator";

export const metadata: Metadata = withSeo({
  title: "Revenue leak estimator for clinics, doctors and hospitals",
  description: "Three inputs, no email: estimate what unanswered enquiries, no-shows and missed local demand cost your practice each month. An India example, in rupees.",
  alternates: { canonical: "/revenue-leak-estimator" },
});

export default function EstimatorPage() {
  return (
    <>
      <div className="mx-auto max-w-[1200px] px-5 pb-8 pt-28 sm:px-6 lg:px-10 lg:pt-36">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link href="/" className="hover:text-paper">Home</Link> <span aria-hidden="true">/</span> <span className="text-paper">Revenue leak estimator</span>
        </nav>
        <h1 className="sr-only">Revenue leak estimator</h1>
      </div>
      <LeakEstimator />
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-6 lg:px-10">
        <p className="max-w-2xl text-muted">
          Want the real figures? <Link href="/get-started#audit-form" className="font-semibold text-gold underline underline-offset-4">Request a free audit</Link>, or read{" "}
          <Link href="/case-studies#sample-report" className="font-semibold text-gold underline underline-offset-4">how we measure enquiries and visits</Link>.
        </p>
      </div>
    </>
  );
}
