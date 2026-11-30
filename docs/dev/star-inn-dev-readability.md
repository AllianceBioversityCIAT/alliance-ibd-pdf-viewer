# STAR Innovation Development: layout and readability

## Feedback

- Justify the body text.
- Innovation type and innovation nature: separate the selected value from its definition.
- Anticipated users (actors, organizations): too spread out, repeating blocks take too much space for little information. Condense.

## What changed

- **Justified body text**: `LabelValueRow` (shared, so all STAR PDFs) and the long paragraphs: readiness level description, Knowledge Sharing answers, the Scaling Potential expansion answer, Evidence description, IP Rights answers and Policy "Evidence for stage". The last line of each paragraph stays left-aligned.
- **Innovation nature / type**: the row shows `Label: Value`, and the catalog definition goes on its own muted 10px line below. `LabelValueRow` gets an optional `description` prop. Rules: `getInnovationNatureDefinition`, `getInnovationTypeDefinition`, and the `InnovationDetailsRow` type.
- **Actors**: compact cards, two per row. Each card has the type icon (26px), the actor type (plus the custom name for Other), and one small Women / Men line. The "ACTOR #n" label is gone.
- **Organizations**: one list of full-width rows that reads as a single card, with thin white dividers. The two-column grid made cards uneven and left empty space. Each row is its own `data-paginator-block`, so a long list can break between rows.
  - Known organization: its name only.
  - Unknown: the type as the title, with its CLARISA description muted below. The sub-type is indented under a blue left bar, with its description.
  - Custom name: "Type: name" (e.g. "Other: other"), same as Actors.
  - The "ORGANIZATION #n" label is gone.
- Each two-card actor row is a `data-paginator-block`.
- **Pagination**: Knowledge Sharing and Scaling Potential are no longer one atomic block. Once Anticipated Users got shorter, the whole Knowledge Sharing section (about 600px) no longer fit and jumped to the next page, leaving it almost blank. Now each question block, and each Scaling group (label + table), moves on its own. The STAR orphan rule keeps the subsection title with its first block. The largest spacer in the demo is now 168px.
- Removed the unused `getActorNumberLabel` and `getOrganizationNumberLabel`.

## Validation

- `tsc --noEmit` and `eslint` pass.
- Screenshot of the inn_dev demo: Actors and Organizations take about 290px, down from about 470px. The Women / Men line breaks at the separator, never inside a value.
