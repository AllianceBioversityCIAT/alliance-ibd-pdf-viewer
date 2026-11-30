import type { ReactNode } from "react";
import type { InnovationDetailsPayload } from "../types";
import { ANTICIPATED_USERS_QUESTION_LABEL } from "../catalogs";
import {
  getAnticipatedUsersLabel,
  shouldRenderActors,
  shouldRenderAnticipatedUsers,
  shouldRenderAnticipatedUsersExpanded,
  shouldRenderOrganizations,
} from "../rules";
import { hasText } from "../../shared/utils";
import { SubSectionBlock } from "../../shared/components/section-title";
import { FieldLabel, LabelValueRow } from "../../shared/components/label-value";
import { ActorCard } from "./actor-card";
import { OrganizationList } from "./organization-card";

/** Compact cards two per row; each row is one paginator block so it never splits across pages. */
function TwoColumnRows({ items }: Readonly<{ items: { key: string; node: ReactNode }[] }>) {
  const rows: (typeof items)[] = [];
  for (let i = 0; i < items.length; i += 2) rows.push(items.slice(i, i + 2));
  return (
    <>
      {rows.map((row) => (
        <div
          key={row.map((item) => item.key).join("|")}
          data-paginator-block
          className="grid grid-cols-2 gap-[6px] w-full"
        >
          {row.map((item) => (
            <div key={item.key} className="min-w-0">
              {item.node}
            </div>
          ))}
        </div>
      ))}
    </>
  );
}

interface AnticipatedUsersSectionProps {
  data: InnovationDetailsPayload;
}

export function AnticipatedUsersSection({
  data,
}: Readonly<AnticipatedUsersSectionProps>) {
  if (!shouldRenderAnticipatedUsers(data)) return null;

  const anticipatedUsersLabel = getAnticipatedUsersLabel(data);
  const expanded = shouldRenderAnticipatedUsersExpanded(data);
  const intendedBeneficiaries = data.intended_beneficiaries_description?.trim() ?? "";
  const expectedOutcome = data.expected_outcome?.trim() ?? "";

  return (
    <SubSectionBlock title="Anticipated Users">
      {anticipatedUsersLabel && (
        <LabelValueRow
          label={ANTICIPATED_USERS_QUESTION_LABEL}
          value={anticipatedUsersLabel}
        />
      )}

      {expanded && hasText(intendedBeneficiaries) && (
        <LabelValueRow
          label="Intended beneficiaries"
          value={intendedBeneficiaries}
        />
      )}

      {expanded && hasText(expectedOutcome) && (
        <LabelValueRow
          label="Expected outcome"
          value={expectedOutcome}
        />
      )}

      {expanded && shouldRenderActors(data) && (
        <div className="flex flex-col gap-[6px]">
          <FieldLabel label="Actors" />
          <TwoColumnRows
            items={(data.actors ?? []).map((actor, index) => ({
              key: String(actor.result_actors_id ?? `actor-${index}`),
              node: <ActorCard payload={data} actor={actor} />,
            }))}
          />
        </div>
      )}

      {expanded && shouldRenderOrganizations(data) && (
        <div className="flex flex-col gap-[6px]">
          <FieldLabel label="Organizations" />
          <OrganizationList payload={data} entries={data.institution_types ?? []} />
        </div>
      )}
    </SubSectionBlock>
  );
}
