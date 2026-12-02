import { Fragment, type ReactNode } from "react";

/**
 * The branch writes its name as "IEEE nec": lowercase, italic, never uppercased.
 * Weight is inherited, so it is bold inside bold headings and regular in body copy.
 */
export function Nec() {
  return <em className="font-serif normal-case italic [font-weight:inherit]">nec</em>;
}

/** Replaces every "IEEE nec" in a string with the correctly styled name. */
export function withOrgName(text: string): ReactNode {
  const parts = text.split("IEEE nec");
  return parts.map((part, i) => (
    <Fragment key={i}>
      {part}
      {i < parts.length - 1 ? (
        <>
          IEEE <Nec />
        </>
      ) : null}
    </Fragment>
  ));
}
