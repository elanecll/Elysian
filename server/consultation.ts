import { z } from "zod";
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import type { Storage as Store } from "./storage.js";
import {
  CONSULTATION_VERSION,
  healthQuestions,
  guestCount,
  type PrivateConsultation,
} from "../shared/consultation.js";
import {
  requiredTreatmentConsents,
  TREATMENT_CONSENT_VERSION,
  type TreatmentConsentRecord,
} from "../shared/treatmentConsent.js";
export const consultationSchema = z
  .object({
    version: z.literal(CONSULTATION_VERSION),
    participants: z
      .array(
        z
          .object({
            name: z.string().trim().min(2).max(120),
            answers: z.record(
              z.string().max(40),
              z
                .object({
                  answer: z.enum(["yes", "no", "unsure"]),
                  details: z.string().trim().max(1000),
                })
                .strict(),
            ),
            ageConfirmed: z.literal(true),
            dataConsent: z.literal(true),
            accuracyConfirmed: z.literal(true),
            treatmentAcknowledgements: z
              .array(
                z
                  .object({
                    serviceId: z.string().max(80),
                    version: z.literal(TREATMENT_CONSENT_VERSION),
                  })
                  .strict(),
              )
              .max(2)
              .optional(),
          })
          .strict(),
      )
      .min(1)
      .max(2),
  })
  .strict();
export function validateConsultation(
  input: z.infer<typeof consultationSchema>,
  ids: string[],
  custom: boolean,
) {
  const questions = healthQuestions(ids, custom);
  const required = requiredTreatmentConsents(ids);
  return (
    input.participants.length === guestCount(ids) &&
    input.participants.every(
      (p) =>
        (p.treatmentAcknowledgements ?? []).length === required.length &&
        required.every((c) =>
          p.treatmentAcknowledgements?.some(
            (a) =>
              a.serviceId === c.serviceId &&
              a.version === TREATMENT_CONSENT_VERSION,
          ),
        ) &&
        Object.keys(p.answers).length === questions.length &&
        questions.every((q) => {
          const a = p.answers[q.id];
          return (
            a && (a.answer === "no" ? a.details === "" : a.details.length >= 2)
          );
        }),
    )
  );
}

const consentPlan = {
  serviceId: z.string().max(80),
  version: z.literal(TREATMENT_CONSENT_VERSION),
  participantName: z.string().trim().min(2).max(120),
  area: z.string().trim().min(2).max(300),
  deviceOrPeel: z.string().trim().min(2).max(500),
  products: z.string().trim().min(2).max(500),
  individualAdvice: z.string().trim().min(2).max(1500),
};
export const dayOfConsentSchema = z
  .object({
    healthChangesReviewed: z.literal(true),
    treatmentConsentObtained: z.literal(true),
    treatmentConsents: z
      .array(
        z.discriminatedUnion("method", [
          z
            .object({
              ...consentPlan,
              method: z.literal("online"),
              signature: z.string().trim().min(2).max(120),
              understood: z.literal(true),
              questionsAnswered: z.literal(true),
              aftercareReceived: z.literal(true),
              voluntary: z.literal(true),
            })
            .strict(),
          z
            .object({
              ...consentPlan,
              method: z.literal("paper"),
              reference: z.string().trim().min(2).max(300),
              paperConsentWitnessed: z.literal(true),
            })
            .strict(),
        ]),
      )
      .max(4)
      .optional(),
  })
  .strict();

export function validDayOfConsents(
  entries: TreatmentConsentRecord[] = [],
  ids: string[],
  names: string[],
) {
  const required = requiredTreatmentConsents(ids);
  const normalise = (name: string) =>
    name.trim().replace(/\s+/g, " ").toLowerCase();
  return (
    entries.length === required.length * names.length &&
    names.every((name) =>
      required.every((c) => {
        const matching = entries.filter(
          (e) =>
            e.serviceId === c.serviceId &&
            normalise(e.participantName) === normalise(name),
        );
        return (
          matching.length === 1 &&
          matching[0].version === TREATMENT_CONSENT_VERSION &&
          (matching[0].method === "paper" ||
            normalise(matching[0].signature) === normalise(name))
        );
      }),
    )
  );
}
const keys = new WeakMap<Store, Buffer>();
async function key(store: Store) {
  const previous = keys.get(store);
  if (previous) return previous;
  let value: Buffer;
  if (store.path === "postgres") {
    const encoded = process.env.HEALTH_DATA_KEY;
    if (!encoded || !/^[A-Za-z0-9+/]{43}=$/.test(encoded))
      throw new Error(
        "Set a permanent HEALTH_DATA_KEY for private consultations.",
      );
    value = Buffer.from(encoded, "base64");
    if (value.length !== 32) throw new Error("Invalid HEALTH_DATA_KEY.");
  } else if (store.path === ":memory:") value = randomBytes(32);
  else {
    const path = `${store.path}.health-key`;
    if (!existsSync(path)) {
      if (
        await store.db
          .prepare("SELECT record_id FROM consultations LIMIT 1")
          .get()
      )
        throw new Error(
          "The consultation encryption key is missing. Restore the original key.",
        );
      try {
        writeFileSync(path, randomBytes(32), { flag: "wx", mode: 0o600 });
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
      }
    }
    value = readFileSync(path);
    if (value.length !== 32)
      throw new Error("Invalid consultation encryption key.");
  }
  keys.set(store, value);
  return value;
}
export async function saveConsultation(
  store: Store,
  id: string,
  value: PrivateConsultation,
) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", await key(store), iv);
  cipher.setAAD(Buffer.from(id));
  const ciphertext = Buffer.concat([
    cipher.update(JSON.stringify(value), "utf8"),
    cipher.final(),
  ]);
  const data = Buffer.concat([iv, cipher.getAuthTag(), ciphertext]).toString(
    "base64",
  );
  await store.db
    .prepare(
      "INSERT INTO consultations VALUES(?,?) ON CONFLICT(record_id) DO UPDATE SET data=excluded.data",
    )
    .run(id, data);
}
export async function getConsultation(
  store: Store,
  id: string,
): Promise<PrivateConsultation | undefined> {
  const row = (await store.db
    .prepare("SELECT data FROM consultations WHERE record_id=?")
    .get(id)) as
    | {
        data: string;
      }
    | undefined;
  if (!row) return;
  const data = Buffer.from(row.data, "base64");
  const decipher = createDecipheriv(
    "aes-256-gcm",
    await key(store),
    data.subarray(0, 12),
  );
  decipher.setAAD(Buffer.from(id));
  decipher.setAuthTag(data.subarray(12, 28));
  return JSON.parse(
    Buffer.concat([
      decipher.update(data.subarray(28)),
      decipher.final(),
    ]).toString("utf8"),
  ) as PrivateConsultation;
}
export const consultationReviewSchema = z
  .object({
    status: z.enum([
      "awaiting_review",
      "information_needed",
      "approved",
      "deferred",
    ]),
    notes: z.string().trim().max(4000),
    protocolChecked: z.boolean(),
    consultationCompleted: z.boolean(),
    offlineDataConsent: z.boolean().default(false),
  })
  .strict()
  .refine(
    (r) =>
      r.status !== "approved" || (r.protocolChecked && r.consultationCompleted),
    "Review the product/device protocol and complete the client consultation before approving.",
  );
