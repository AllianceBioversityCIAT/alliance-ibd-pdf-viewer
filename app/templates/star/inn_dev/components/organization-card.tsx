import type { InnovationDetailsPayload, InstitutionType } from "../types";
import {
  getKnownOrganizationName,
  getOrganizationCustomName,
  getOrganizationSubtypeDescription,
  getOrganizationSubtypeDisplay,
  getOrganizationTypeDescription,
  getOrganizationTypeDisplay,
  isOrganizationKnown,
} from "../rules";
import { STAR_COLORS } from "../../shared/tokens";

interface OrganizationView {
  title: string;
  /** Muted definition under the title (type description). */
  description: string | null;
  subtype: string | null;
  subtypeDescription: string | null;
}

function getOrganizationView(
  payload: InnovationDetailsPayload,
  entry: InstitutionType,
): OrganizationView | null {
  const institutionName = getKnownOrganizationName(payload, entry);
  if (isOrganizationKnown(entry) && institutionName) {
    return { title: institutionName, description: null, subtype: null, subtypeDescription: null };
  }

  const customName = getOrganizationCustomName(entry);
  const type = getOrganizationTypeDisplay(payload, entry);
  const subtype = getOrganizationSubtypeDisplay(payload, entry);
  // A custom name hides the type in the rules; show it as "Other: name", same as Actors
  const rawTypeId = entry.institution_type_id;
  const rawTypeLabel =
    customName && rawTypeId != null ? payload.institution_type_labels?.[rawTypeId]?.trim() : null;
  const title = [type ?? rawTypeLabel, customName].filter(Boolean).join(": ") || subtype;
  if (!title) return null;

  return {
    title,
    description: type ? getOrganizationTypeDescription(payload, entry) : null,
    subtype: type ? subtype : null,
    subtypeDescription: type && subtype ? getOrganizationSubtypeDescription(payload, entry) : null,
  };
}

function MutedText({ children }: Readonly<{ children: string }>) {
  return (
    <p
      className="text-[9.5px] leading-[1.3] break-words m-0 text-justify"
      style={{ color: STAR_COLORS.greyMuted }}
    >
      {children}
    </p>
  );
}

function OrganizationRow({ view }: Readonly<{ view: OrganizationView }>) {
  return (
    <div className="flex flex-col gap-[2px] min-w-0">
      <p
        className="text-[11px] font-semibold leading-[1.2] break-words m-0"
        style={{ color: STAR_COLORS.cardTitle }}
      >
        {view.title}
      </p>
      {view.description && <MutedText>{view.description}</MutedText>}
      {view.subtype && (
        <div
          className="flex flex-col gap-[1px] mt-[3px] pl-[8px] border-l-2"
          style={{ borderColor: STAR_COLORS.lightBlue300 }}
        >
          <p className="text-[10px] leading-[1.25] break-words m-0">
            <span className="font-bold" style={{ color: STAR_COLORS.primaryBlue500 }}>
              Sub-type:
            </span>{" "}
            <span className="font-semibold" style={{ color: STAR_COLORS.bodyText }}>
              {view.subtype}
            </span>
          </p>
          {view.subtypeDescription && <MutedText>{view.subtypeDescription}</MutedText>}
        </div>
      )}
    </div>
  );
}

interface OrganizationListProps {
  payload: InnovationDetailsPayload;
  entries: InstitutionType[];
}

/**
 * Organizations as one list: full-width rows that read as a single card, separated by thin lines.
 * Each row is its own paginator block, so a long list can still break between rows.
 */
export function OrganizationList({ payload, entries }: Readonly<OrganizationListProps>) {
  const views = entries
    .filter((entry) => entry && typeof entry === "object")
    .map((entry, index) => ({
      key: String(entry.result_institution_type_id ?? `${entry.institution_id}-${index}`),
      view: getOrganizationView(payload, entry),
    }))
    .filter((item): item is { key: string; view: OrganizationView } => item.view !== null);

  if (views.length === 0) return null;

  return (
    <div className="flex flex-col w-full">
      {views.map((item, i) => {
        const first = i === 0;
        const last = i === views.length - 1;
        return (
          <div
            key={item.key}
            data-paginator-block
            className={`py-[9px] px-[14px] ${first ? "rounded-t-[10px]" : ""} ${last ? "rounded-b-[10px]" : ""}`}
            style={{
              backgroundColor: STAR_COLORS.cardBg,
              borderTop: first ? undefined : `1px solid ${STAR_COLORS.white}`,
            }}
          >
            <OrganizationRow view={item.view} />
          </div>
        );
      })}
    </div>
  );
}
