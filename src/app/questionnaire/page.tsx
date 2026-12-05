import type { Metadata } from "next";
import { Suspense } from "react";
import QuestionnaireClient from "@/components/QuestionnaireClient";

export const metadata: Metadata = {
  title: "20-Point Backend Readiness Questionnaire — Bamikefa Adewale",
  description:
    "Complete the 20-Point Backend Readiness Questionnaire for startup founders and get an instant readiness score and gap report.",
};

export default function QuestionnairePage() {
  return (
    <Suspense
      fallback={
        <div className="container container--narrow" style={{ padding: "48px 24px" }}>
          Loading questionnaire...
        </div>
      }
    >
      <QuestionnaireClient />
    </Suspense>
  );
}
