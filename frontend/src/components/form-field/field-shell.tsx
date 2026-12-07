import type { ReactNode } from "react";

/**
 * White rounded control with a faint border (so it shows on white cards too); a dark ring
 * marks focus and errors. Text is 16px on phones: iOS Safari
 * and in-app browsers (Instagram, Facebook, …) zoom the page when a smaller field is focused.
 */
export const CONTROL_CLASS =
  "w-full rounded-md border border-brand-black/15 bg-brand-white px-4 py-3 text-base sm:text-sm placeholder:text-brand-black/50 focus:ring-2 focus:ring-brand-black/40 focus:outline-none aria-invalid:ring-2 aria-invalid:ring-brand-black";

/** Ids and ARIA attributes linking a control to its label and error message. */
export function fieldA11y(name: string, error: string | undefined) {
  const errorId = `${name}-error`;
  return {
    id: `field-${name}`,
    errorId,
    control: {
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? errorId : undefined,
    },
  };
}

/**
 * Visually the design shows the label as a placeholder ("Email*"); the real `<label>` stays
 * available to screen readers, and the error is announced as the control's description.
 */
export function FieldShell(props: {
  readonly id: string;
  readonly label: string;
  readonly errorId: string;
  readonly error: string | undefined;
  readonly children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={props.id} className="sr-only">
        {props.label}
      </label>
      {props.children}
      {props.error && (
        <p id={props.errorId} className="mt-1.5 text-xs text-brand-black">
          {props.error}
        </p>
      )}
    </div>
  );
}
