import { STAR_COLORS } from "../tokens";

interface LabelValueRowProps {
  label: string;
  value: string;
  /** Optional definition of the selected value, on its own muted line below. */
  description?: string | null;
}

export function LabelValueRow({ label, value, description }: Readonly<LabelValueRowProps>) {
  const row = (
    <p className="text-[11px] leading-[1.25] w-full text-justify m-0">
      <span className="font-bold" style={{ color: STAR_COLORS.primaryBlue500 }}>
        {label}:
      </span>{" "}
      <span style={{ color: STAR_COLORS.bodyText }}>{value}</span>
    </p>
  );
  if (!description) return row;

  return (
    <div className="flex flex-col gap-[3px] w-full">
      {row}
      <p
        className="text-[10px] leading-[1.3] w-full text-justify m-0"
        style={{ color: STAR_COLORS.greyMuted }}
      >
        {description}
      </p>
    </div>
  );
}

interface FieldLabelProps {
  label: string;
}

/** Bold blue field label without a value — e.g. "Actors:" before repeated cards. */
export function FieldLabel({ label }: Readonly<FieldLabelProps>) {
  return (
    <p className="text-[11px] leading-[1.25] w-full m-0">
      <span className="font-bold" style={{ color: STAR_COLORS.primaryBlue500 }}>
        {label}:
      </span>
    </p>
  );
}

interface KeywordListProps {
  keywords: string[];
}

export function KeywordList({ keywords }: Readonly<KeywordListProps>) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {keywords.map((keyword) => (
        <span
          key={keyword}
          className="text-[10px] px-2 py-0.5 rounded-full"
          style={{
            backgroundColor: STAR_COLORS.grey300,
            color: STAR_COLORS.bodyText,
          }}
        >
          {keyword}
        </span>
      ))}
    </div>
  );
}
