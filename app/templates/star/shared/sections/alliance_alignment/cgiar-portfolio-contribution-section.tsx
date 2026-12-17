import type { AllianceAlignmentPayload } from "./types";
import {
  getCgiarPortfolioContribution,
  getCgiarSciencePrograms,
  POOL_FUNDING_TAG_LABEL,
  shouldRenderCgiarPortfolioBox,
} from "./rules";
import { SectionTitle } from "../../components/section-title";
import { InfoCard } from "../../components/info-card";
import { STAR_COLORS } from "../../tokens";

const CONTENT_WIDTH_CLASS = "w-full max-w-[521px]";

interface CgiarPortfolioContributionSectionProps {
  data: AllianceAlignmentPayload | null | undefined;
  /** general_information.year — the box only shows for 2026+ results. */
  reportingYear: unknown;
}

/** Separate box at the end of the PDF: is the result marked as contributing to the CGIAR Portfolio? */
export function CgiarPortfolioContributionSection({
  data,
  reportingYear,
}: Readonly<CgiarPortfolioContributionSectionProps>) {
  if (!shouldRenderCgiarPortfolioBox(data, reportingYear)) return null;
  const contributes = getCgiarPortfolioContribution(data) === true;
  const sciencePrograms = contributes ? getCgiarSciencePrograms(data) : [];

  return (
    <section className={`flex flex-col gap-2.5 ${CONTENT_WIDTH_CLASS}`} data-paginator-block>
      <SectionTitle>{POOL_FUNDING_TAG_LABEL}</SectionTitle>
      <InfoCard className={CONTENT_WIDTH_CLASS}>
        <div className="flex flex-col gap-[8px]">
          <p className="text-[11px] leading-[1.25] m-0">
            <span className="font-bold" style={{ color: STAR_COLORS.primaryBlue500 }}>
              Is this result contributing to the CGIAR Portfolio?
            </span>{" "}
            <span className="font-semibold" style={{ color: STAR_COLORS.bodyText }}>
              {contributes ? "Yes" : "No"}
            </span>
          </p>
          {/* When it contributes: which Science Program / Accelerator it is mapped to */}
          {sciencePrograms.length > 0 && (
            <p className="text-[11px] leading-[1.25] m-0">
              <span className="font-bold" style={{ color: STAR_COLORS.primaryBlue500 }}>
                Mapped Science Program / Accelerator:
              </span>{" "}
              <span style={{ color: STAR_COLORS.bodyText }}>{sciencePrograms.join("; ")}</span>
            </p>
          )}
        </div>
      </InfoCard>
    </section>
  );
}
