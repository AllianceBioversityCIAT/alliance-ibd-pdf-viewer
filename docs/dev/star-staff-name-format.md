# STAR: one display format for Alliance staff names

## Feedback

The same person's name is often written differently in Main Contact Person and Principal Investigator. Unify how staff names are displayed.

## Cause

- Main contact comes from `general_information.main_contact_display`, as "First Last (email)".
- The PI comes from `contracts[].project_lead_description` (Agresso), as "Last, First", sometimes in capitals.

## What changed

- `shared/utils.ts`:
  - `formatPersonName` turns "Last, First" into "First Last" and all-caps words into capitalized ones ("GRESPAN" → "Grespan"). Mixed-case words ("McDonald", "van der") are kept. Values with digits, `@` or several commas are only trimmed.
  - `formatContactDisplay` formats the name inside "Name (email)" and keeps the email. A bare email stays as it is.
- Principal investigator (Alliance Alignment contracts) uses `formatPersonName`.
- Main contact person (General Information) uses `formatContactDisplay`.
- Both are shared sections, so this applies to all STAR PDFs.

## Validation

- `tsc --noEmit` and `eslint` pass.
- `tsx` cases: "Grespan, Gabriele" → "Gabriele Grespan"; "GRESPAN, GABRIELE" → "Gabriele Grespan"; "O'NEILL, MARY-JANE" → "Mary-Jane O'Neill"; "van der Berg, Anna" → "Anna van der Berg"; "Chinyere, Obilo (o.chinyere@cgiar.org)" → "Obilo Chinyere (o.chinyere@cgiar.org)"; emails, `null`, numbers and "A, B, C" are unchanged or hidden.

## Open items

- The cleanest fix is for the backend to send the same name source (e.g. the staff directory's first and last name) for both fields. The PDF normalization covers the "Last, First" vs "First Last" difference, not spelling differences between systems.
