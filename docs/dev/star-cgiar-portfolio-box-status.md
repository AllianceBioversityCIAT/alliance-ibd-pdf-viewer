# STAR: CGIAR Portfolio box and result status alignment

## Feedback

- "Contributing to CGIAR Portfolio": remove it from the Alliance Alignment project box. Add a separate box at the end of the document showing whether the result is marked as contributing. Show it only for 2026 results (later changed: not tied to the year, see Decisions).
- Result status shows in Capacity Sharing but not in Innovation Development. Check whether that is intended.

## What changed

- The `Contributing to CGIAR Portfolio` pill is removed from the Contributing Projects cards. `PoolFundingBadge` was deleted (no other use).
- The "Contract status" row is removed from the Contributing Projects cards too (feedback).
- New shared `CgiarPortfolioContributionSection` (`shared/sections/alliance_alignment/cgiar-portfolio-contribution-section.tsx`), rendered last in `cap_sharing`, `inn_dev` and `policy_change`. It shows the title "Contributing to CGIAR Portfolio" and a card with "Is this result contributing to the CGIAR Portfolio? Yes/No".
- Rules (`alliance_alignment/rules.ts`):
  - `getCgiarPortfolioContribution`: the result-level `alliance_alignment.is_pool_funding_contributor` wins if sent. Otherwise the value is Yes when any contract is flagged, No when contracts carry the flag but none is true, and null when there is no flag.
  - `shouldRenderCgiarPortfolioBox`: the box renders whenever the value is not null. It does not look at the result year.
- **Status**: this was not intended. The `inn_dev` template did not pass `status` to `PageShell`, which `cap_sharing` and `policy_change` already did. Fixed, and the inn_dev demo now has a status ("Submitted").

## SP/A mapped (Fabio's amendment)

- When the answer is Yes, the box adds "Mapped Science Program / Accelerator: SP02 - Sustainable Farming".
- Source: `alliance_alignment.cgiar_science_programs` (result-level list) wins. Otherwise each flagged contract's `contracts[].cgiar_science_program`. Either can be `{ code, name }` or a plain label. Values are deduplicated and joined with "; ".
- With No, or with no SP/A data, the line is hidden.
- STAR does not send this yet: the backend must add it. The policy demo has SP02 on contract A1048.

## Decisions

- The box is **not tied to the result year**. The first version only showed it for 2026+ results; the user asked to remove that: the year only governs when the data is filled in, and the PDF shows whatever data comes. If a 2025 or 2022 result carries the flag, the box shows. Without the flag, it is hidden.
- `CGIAR_PORTFOLIO_BOX_FROM_YEAR` and the `reportingYear` prop were removed.

## Validation

- `tsc --noEmit` and `eslint` pass.
- All three demos flag a contract, so the box shows at the end with "Yes" in each, including inn_dev (year 2025). Policy also shows the mapped SP/A (SP02). Inn_dev header shows the SUBMITTED status and its note.
