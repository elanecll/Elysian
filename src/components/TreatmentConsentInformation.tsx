import React from "react";
import { requiredTreatmentConsents } from "../../shared/treatmentConsent";

export function TreatmentConsentInformation({
  serviceId,
}: {
  serviceId: string;
}) {
  const doc = requiredTreatmentConsents([serviceId])[0];
  if (!doc) return null;
  return (
    <div className="space-y-3 text-sm leading-relaxed">
      <p>{doc.overview}</p>
      <p>
        <strong>Expected effects. </strong>
        {doc.effects}
      </p>
      <p>
        <strong>Possible risks. </strong>
        {doc.risks}
      </p>
      <p>
        <strong>What to disclose. </strong>
        {doc.disclosures}
      </p>
      <p>
        <strong>Aftercare. </strong>
        {doc.aftercare}
      </p>
      <p>
        You can choose another suitable option or no treatment, ask questions
        and withdraw consent before treatment or ask your therapist to stop.
      </p>
      <a
        href={doc.pdf}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block font-medium underline"
      >
        Download printable {doc.title} consent form (PDF)
      </a>
    </div>
  );
}
