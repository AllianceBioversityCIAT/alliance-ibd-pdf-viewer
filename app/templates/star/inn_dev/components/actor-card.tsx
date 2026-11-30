import { Fragment } from "react";
import type { Actor, InnovationDetailsPayload } from "../types";
import {
  getActorCustomName,
  getActorDisaggregationFields,
  getActorTypeDisplay,
  getActorTypeIcon,
  shouldRenderActorCustomName,
} from "../rules";
import { STAR_COLORS } from "../../shared/tokens";

/** The S3 images are white icons on transparent, so they sit on a blue circle. */
function ActorTypeIcon({ src }: Readonly<{ src: string }>) {
  return (
    <span
      className="flex items-center justify-center shrink-0 w-[26px] h-[26px] rounded-full"
      style={{ backgroundColor: STAR_COLORS.lightBlue300 }}
      aria-hidden
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- static PDF render */}
      <img src={src} alt="" className="block w-[17px] h-[17px] object-contain" />
    </span>
  );
}

interface ActorCardProps {
  payload: InnovationDetailsPayload;
  actor: Actor;
}

/**
 * Compact actor card for a two-column grid: [icon] actor type (+ custom name),
 * then one small line with the Women / Men disaggregation. No "ACTOR #n" label.
 */
export function ActorCard({ payload, actor }: Readonly<ActorCardProps>) {
  const actorType = getActorTypeDisplay(payload, actor);
  const customName = shouldRenderActorCustomName(actor) ? getActorCustomName(actor) : null;
  const disaggregation = getActorDisaggregationFields(actor);
  const icon = getActorTypeIcon(payload, actor);

  const title = [actorType, customName].filter(Boolean).join(": ");
  if (!title && disaggregation.length === 0) return null;

  return (
    <div
      className="flex items-center gap-[10px] rounded-[10px] py-[8px] px-[12px] w-full h-full min-w-0"
      style={{ backgroundColor: STAR_COLORS.cardBg }}
    >
      {icon && <ActorTypeIcon src={icon} />}
      <div className="flex flex-col gap-[2px] min-w-0">
        {title && (
          <p
            className="text-[11px] font-semibold leading-[1.2] break-words m-0"
            style={{ color: STAR_COLORS.cardTitle }}
          >
            {title}
          </p>
        )}
        {disaggregation.length > 0 && (
          <p className="text-[9.5px] leading-[1.3] m-0">
            {disaggregation.map((field, i) => (
              // Each "Women: …" / "Men: …" stays on one line; the break falls at the separator
              <Fragment key={field.label}>
                {i > 0 && <span style={{ color: STAR_COLORS.grey500 }}> · </span>}
                <span className="whitespace-nowrap">
                  <span className="font-bold" style={{ color: STAR_COLORS.primaryBlue500 }}>
                    {field.label}:
                  </span>{" "}
                  <span style={{ color: STAR_COLORS.bodyText }}>{field.value}</span>
                </span>
              </Fragment>
            ))}
          </p>
        )}
      </div>
    </div>
  );
}
