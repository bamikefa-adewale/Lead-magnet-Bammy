import type { Metadata } from "next";
import { Suspense } from "react";
import AssessmentClient from "@/components/AssessmentClient";

export const metadata: Metadata = {
  title: "21-Point Backend Readiness Assessment — Bamikefa Adewale",
  description:
    "Complete the 21-Point Backend Readiness Assessment for startup founders and get an instant readiness score and gap report.",
};

export default function AssessmentPage() {
  return (
    <Suspense
      fallback={
        <div className="container container--narrow" style={{ padding: "48px 24px" }}>
          Loading assessment...
        </div>
      }
    >
      <AssessmentClient />
    </Suspense>
  );
}
