export const TREATMENT_CONSENT_VERSION = "2026-11-29-v1";
export const CONSENT_DECLARATIONS = [
  [
    "understood",
    "I am 18 or older. My therapist has explained the specified treatment, its expected effects, risks, alternatives and recovery, and I understand that results are not guaranteed.",
  ],
  [
    "questionsAnswered",
    "I have disclosed relevant health information and changes. I have had time to consider the treatment and my questions have been answered to my satisfaction.",
  ],
  [
    "aftercareReceived",
    "I have received and understood the written aftercare for my treatment and know whom to contact with concerns.",
  ],
  [
    "voluntary",
    "I freely consent to the specified treatment today. I understand that I may decline or withdraw consent before treatment and ask my therapist to stop during treatment.",
  ],
] as const;

export const TREATMENT_CONSENTS = [
  {
    serviceId: "clinicare-microneedling",
    title: "Clinicare Microneedling",
    pdf: "/forms/elysian-microneedling-consent.pdf",
    overview:
      "Microneedling uses fine needles to make controlled punctures in the skin. Your therapist will explain the proposed device, treatment area and products, expected benefits, alternatives and recovery before you decide whether to proceed. Results vary and are not guaranteed.",
    effects:
      "Temporary redness, warmth, tenderness, tightness, swelling, dryness and pinpoint bleeding may occur.",
    risks:
      "Possible complications include infection, reactivation of cold sores, bruising, allergic reactions, persistent irritation, changes in skin colour, scarring and an unsatisfactory result. Risks depend on your skin, health, device, products and treatment settings.",
    disclosures:
      "Tell your therapist about medicines and supplements, including isotretinoin, blood-thinning medicines and steroids; pregnancy or breastfeeding; allergies to metals, skincare or anaesthetic; cold sores; active skin problems; unusual scars or pigment changes; healing problems; recent sun exposure and recent cosmetic procedures. Do not stop prescribed medication without advice from your prescriber.",
    aftercare:
      "Follow the written aftercare agreed with your therapist, including skin hygiene, sun protection and when to restart skincare, make-up, exercise and heat exposure. Do not pick or scratch treated skin. Contact the spa about unexpected or worsening symptoms and seek medical help for severe pain, spreading redness, discharge, fever or other concerning symptoms.",
    sources: [
      {
        title:
          "Chelsea and Westminster Hospital NHS: microneedling information",
        url: "https://www.chelwest.nhs.uk/your-visit/patient-leaflets/microneedling-pre-treatment-information-for-patients",
      },
      {
        title: "American Academy of Dermatology: microneedling",
        url: "https://www.aad.org/public/cosmetic/scars-stretch-marks/microneedling-fade-scars",
      },
    ],
  },
  {
    serviceId: "cliniccare-chemical-peeling",
    title: "Clinicare Chemical Peeling",
    pdf: "/forms/elysian-chemical-peeling-consent.pdf",
    overview:
      "A chemical peel applies an acid preparation to exfoliate the skin. Your therapist will identify the exact peel, strength, treatment area, expected benefits, alternatives and recovery before you decide whether to proceed. The plan must follow the product instructions. Results vary and are not guaranteed.",
    effects:
      "Stinging, warmth, redness, tightness, dryness, sensitivity and flaking or peeling may occur. Visible peeling is not required for a response and recovery varies.",
    risks:
      "Possible complications include chemical burns, blistering, persistent redness, dermatitis or allergic reactions, infection, cold-sore flare-ups, delayed healing, changes in skin colour, scarring and an unsatisfactory result. Accidental eye exposure can cause injury. Your individual risk depends on the peel, your skin and your health.",
    disclosures:
      "Tell your therapist about allergies, including aspirin/salicylates or peel ingredients; pregnancy or breastfeeding; medicines and supplements, including isotretinoin and retinoids; cold sores; skin infections or inflammation; unusual scars or pigment changes; healing problems; sun exposure, waxing, exfoliation and recent cosmetic procedures. Do not stop prescribed medication without advice from your prescriber.",
    aftercare:
      "Follow the written preparation and aftercare for your exact peel. Use the advised sun protection and gentle skincare. Do not pull or pick peeling skin. Ask when you may restart active skincare, make-up, hair removal, exercise and heat exposure. Contact the spa about unexpected or worsening symptoms. Seek urgent medical help for severe pain, significant blistering, signs of infection or eye exposure.",
    sources: [
      {
        title: "4T Medical: Clinicare chemical peel treatment guide",
        url: "https://www.4tmedical.com/treatment-plan/chemical-peel-treatment-guide/",
      },
      {
        title: "British College of Aesthetic Medicine: chemical peels",
        url: "https://bcam.ac.uk/patients/treatments/chemical_peels.aspx",
      },
      {
        title: "CPSA: skin rejuvenation standards (consultation draft)",
        url: "https://www.cosmeticstandards.org.uk/uploads/1/0/6/2/106271141/cpsa_skin_rejuvenation_standards_for_consultation_final.pdf",
      },
    ],
  },
] as const;

export function requiredTreatmentConsents(ids: string[]) {
  return TREATMENT_CONSENTS.filter((c) => ids.includes(c.serviceId));
}

export type TreatmentConsentRecord = {
  serviceId: string;
  version: string;
  participantName: string;
  area: string;
  deviceOrPeel: string;
  products: string;
  individualAdvice: string;
  informationSnapshot?: string;
} & (
  | {
      method: "online";
      signature: string;
      understood: true;
      questionsAnswered: true;
      aftercareReceived: true;
      voluntary: true;
    }
  | { method: "paper"; reference: string; paperConsentWitnessed: true }
);
