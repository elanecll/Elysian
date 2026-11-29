# Treatment-specific consent

Applies only to `clinicare-microneedling` and `cliniccare-chemical-peeling`.

## Booking

Each customer reads the applicable treatment information and acknowledges it with their health questionnaire. This acknowledges information, rather than claiming the customer has already had a consultation or given final treatment consent. Approval of the private health consultation still precedes the deposit request. Payment does not imply treatment consent.

## Before treatment

In the booking's private CRM health review, use **Day-of-treatment check**. For each applicable treatment and guest, record the area, exact device or peel, products and individual discussion/aftercare. Complete a fresh record for each visit.

- **Online:** the customer reads the information, makes their own declarations and types their full name on the therapist's device after the consultation. The therapist witnesses this. The name must match the health questionnaire. This is a witnessed typed-name acknowledgement, not independent identity verification.
- **Paper:** download the relevant two-page PDF, complete and sign it together, retain it privately, then record its private reference and the owner's witnessing declaration.

The existing appointment-date, approved-consultation, confirmed-booking and payment checks still apply. New specialist checks cannot be saved without the applicable final consent. The server supplies the date/time and witnessing owner. The consent's version, original wording and individual plan are saved inside the encrypted private consultation, excluded from public receipts, routine CSV exports and payment-provider payloads. Existing recorded checks remain unchanged.

Check the wording against the actual manufacturer instructions, training and insurer requirements before clinical use. Discuss individual risk and alternatives and supply the treatment-specific written aftercare. The forms do not provide medical clearance. Cosmetic photo/marketing permission is not included.

## Printable forms

- `public/forms/elysian-microneedling-consent.pdf`
- `public/forms/elysian-chemical-peeling-consent.pdf`

The review copies are also saved in `output/pdf/`. The forms contain their clinical information sources. Review forms when protocols or products change, increment `TREATMENT_CONSENT_VERSION` and regenerate both PDFs from the shared content.

```sh
mkdir -p tmp/pdfs
node --import tsx --input-type=module -e 'import {TREATMENT_CONSENTS, TREATMENT_CONSENT_VERSION, CONSENT_DECLARATIONS} from "./shared/treatmentConsent.ts"; console.log(JSON.stringify({docs:TREATMENT_CONSENTS,version:TREATMENT_CONSENT_VERSION,declarations:CONSENT_DECLARATIONS}))' > tmp/pdfs/consent-content.json
python3 scripts/create-consent-pdfs.py
```

The PDF generator requires ReportLab and pypdf. Validate and visually inspect all four pages after regeneration.
