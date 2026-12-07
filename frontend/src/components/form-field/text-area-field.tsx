import { CONTROL_CLASS, FieldShell, fieldA11y } from "./field-shell";
import type { TextAreaFieldProps } from "./form-field.types";

export function TextAreaField({ name, label, error, required, ...textarea }: TextAreaFieldProps) {
  const { id, errorId, control } = fieldA11y(name, error);
  return (
    <FieldShell id={id} label={label} errorId={errorId} error={error}>
      <textarea
        {...textarea}
        {...control}
        id={id}
        name={name}
        required={required}
        placeholder={required ? `${label}*` : label}
        className={`${CONTROL_CLASS} min-h-40 resize-y`}
      />
    </FieldShell>
  );
}
