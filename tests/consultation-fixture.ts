import {
  CONSULTATION_VERSION,
  guestCount,
  healthQuestions,
  type ConsultationInput,
} from "../shared/consultation";
import {
  requiredTreatmentConsents,
  TREATMENT_CONSENT_VERSION,
} from "../shared/treatmentConsent";
export function testConsultation(
  ids = ["hydrodemabrasion-facial"],
  custom = false,
): ConsultationInput {
  return {
    version: CONSULTATION_VERSION,
    participants: Array.from({ length: guestCount(ids) }, (_, i) => ({
      name: `Fixture Guest ${i + 1}`,
      ageConfirmed: true,
      dataConsent: true,
      accuracyConfirmed: true,
      treatmentAcknowledgements: requiredTreatmentConsents(ids).map((doc) => ({
        serviceId: doc.serviceId,
        version: TREATMENT_CONSENT_VERSION,
      })),
      answers: Object.fromEntries(
        healthQuestions(ids, custom).map((q) => [
          q.id,
          { answer: "no", details: "" },
        ]),
      ),
    })),
  };
}
