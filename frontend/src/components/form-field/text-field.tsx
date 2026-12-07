import { CONTROL_CLASS, FieldShell, fieldA11y } from "./field-shell";
import type { TextFieldProps } from "./form-field.types";

export function TextField({ name, label, error, required, ...input }: TextFieldProps) {
  const { id, errorId, control } = fieldA11y(name, error);
  return (
    <FieldShell id={id} label={label} errorId={errorId} error={error}>
      <input
        {...input}
        {...control}
        id={id}
        name={name}
        required={required}
        placeholder={required ? `${label}*` : label}
        className={CONTROL_CLASS}
      />
    </FieldShell>
  );
}
