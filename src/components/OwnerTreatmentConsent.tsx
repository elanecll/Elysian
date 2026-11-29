import React from "react";
import {
  requiredTreatmentConsents,
  TREATMENT_CONSENT_VERSION,
  CONSENT_DECLARATIONS,
} from "../../shared/treatmentConsent";
import { Field, inputClass } from "./PaymentUI";
import { TreatmentConsentInformation } from "./TreatmentConsentInformation";

export interface ConsentDraft {
  serviceId: string;
  participantName: string;
  method: "online" | "paper";
  area: string;
  deviceOrPeel: string;
  products: string;
  individualAdvice: string;
  signature: string;
  reference: string;
  understood: boolean;
  questionsAnswered: boolean;
  aftercareReceived: boolean;
  voluntary: boolean;
  paperConsentWitnessed: boolean;
}
export function consentDrafts(ids: string[], names: string[]): ConsentDraft[] {
  return names.flatMap((participantName) =>
    requiredTreatmentConsents(ids).map((doc) => ({
      serviceId: doc.serviceId,
      participantName,
      method: "online" as const,
      area: "",
      deviceOrPeel: "",
      products: "",
      individualAdvice: "",
      signature: "",
      reference: "",
      understood: false,
      questionsAnswered: false,
      aftercareReceived: false,
      voluntary: false,
      paperConsentWitnessed: false,
    })),
  );
}
export function consentDraftReady(d: ConsentDraft) {
  const name = (s: string) => s.trim().replace(/\s+/g, " ").toLowerCase();
  return (
    [d.area, d.deviceOrPeel, d.products, d.individualAdvice].every(
      (v) => v.trim().length >= 2,
    ) &&
    (d.method === "paper"
      ? d.reference.trim().length >= 2 && d.paperConsentWitnessed
      : name(d.signature) === name(d.participantName) &&
        d.understood &&
        d.questionsAnswered &&
        d.aftercareReceived &&
        d.voluntary)
  );
}
export function consentPayload(d: ConsentDraft) {
  const base = {
    serviceId: d.serviceId,
    participantName: d.participantName,
    version: TREATMENT_CONSENT_VERSION,
    area: d.area,
    deviceOrPeel: d.deviceOrPeel,
    products: d.products,
    individualAdvice: d.individualAdvice,
  };
  return d.method === "paper"
    ? {
        ...base,
        method: "paper" as const,
        reference: d.reference,
        paperConsentWitnessed: d.paperConsentWitnessed,
      }
    : {
        ...base,
        method: "online" as const,
        signature: d.signature,
        understood: d.understood,
        questionsAnswered: d.questionsAnswered,
        aftercareReceived: d.aftercareReceived,
        voluntary: d.voluntary,
      };
}
export function OwnerTreatmentConsent({
  value,
  onChange,
}: {
  value: ConsentDraft[];
  onChange: (v: ConsentDraft[]) => void;
}) {
  const update = (i: number, patch: Partial<ConsentDraft>) =>
    onChange(value.map((d, n) => (n === i ? { ...d, ...patch } : d)));
  return (
    <div className="space-y-5">
      {value.map((d, i) => {
        const doc = requiredTreatmentConsents([d.serviceId])[0];
        return (
          <section
            key={`${d.serviceId}-${i}`}
            className="space-y-3 rounded-xl border border-[#D6C3A3] bg-white p-4"
            aria-label={`${doc.title} final consent for ${d.participantName}`}
          >
            <h5 className="font-display text-lg">
              {doc.title} - {d.participantName}
            </h5>
            <p className="text-sm">
              Complete together after the consultation and before treatment. The
              customer completes the online declarations and types their own
              name. For a signed paper form, retain the original privately.
            </p>
            <details>
              <summary className="cursor-pointer text-sm underline">
                Read treatment information / download form
              </summary>
              <div className="mt-3">
                <TreatmentConsentInformation serviceId={d.serviceId} />
              </div>
            </details>
            <Field label="Consent method">
              <select
                className={inputClass}
                value={d.method}
                onChange={(e) =>
                  update(i, {
                    method: e.target.value as ConsentDraft["method"],
                    signature: "",
                    reference: "",
                    understood: false,
                    questionsAnswered: false,
                    aftercareReceived: false,
                    voluntary: false,
                    paperConsentWitnessed: false,
                  })
                }
              >
                <option value="online">
                  Customer signs online with therapist
                </option>
                <option value="paper">
                  Signed paper form retained privately
                </option>
              </select>
            </Field>
            {(
              [
                ["area", "Treatment area", 300],
                [
                  "deviceOrPeel",
                  "Exact device / peel name and strength or settings",
                  500,
                ],
                [
                  "products",
                  "Products and anaesthetic, if used (or none)",
                  500,
                ],
                [
                  "individualAdvice",
                  "Individual risks, alternatives, recovery and written aftercare discussed",
                  1500,
                ],
              ] as const
            ).map(([key, label, max]) => (
              <Field key={key} label={label}>
                <textarea
                  className={inputClass}
                  maxLength={max}
                  value={d[key]}
                  onChange={(e) => update(i, { [key]: e.target.value })}
                />
              </Field>
            ))}
            {d.method === "online" ? (
              <>
                {CONSENT_DECLARATIONS.map(([key, label]) => (
                  <label key={key} className="flex items-start gap-3 text-sm">
                    <input
                      type="checkbox"
                      className="mt-1 shrink-0"
                      checked={d[key]}
                      onChange={(e) => update(i, { [key]: e.target.checked })}
                    />
                    {label}
                  </label>
                ))}
                <Field
                  label={`Customer signature - type full name (${d.participantName})`}
                >
                  <input
                    autoComplete="off"
                    className={inputClass}
                    maxLength={120}
                    value={d.signature}
                    onChange={(e) => update(i, { signature: e.target.value })}
                  />
                </Field>
                <p className="text-xs">
                  By typing my full name I sign these declarations for this
                  treatment. The saved record includes today's date, time, the
                  form version and the witnessing owner.
                </p>
              </>
            ) : (
              <>
                <Field label="Private reference for the signed paper form">
                  <input
                    className={inputClass}
                    maxLength={300}
                    value={d.reference}
                    onChange={(e) => update(i, { reference: e.target.value })}
                  />
                </Field>
                <label className="flex items-start gap-3 text-sm">
                  <input
                    type="checkbox"
                    className="mt-1 shrink-0"
                    checked={d.paperConsentWitnessed}
                    onChange={(e) =>
                      update(i, { paperConsentWitnessed: e.target.checked })
                    }
                  />
                  I witnessed the customer's signed consent for this treatment
                  today after explaining the plan, risks, alternatives and
                  aftercare. The signed form is retained in the private clinical
                  record.
                </label>
              </>
            )}
          </section>
        );
      })}
    </div>
  );
}
