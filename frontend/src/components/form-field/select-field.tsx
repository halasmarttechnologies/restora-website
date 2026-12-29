import { CONTROL_CLASS, FieldShell, fieldA11y } from "./field-shell";
import type { SelectFieldProps } from "./form-field.types";

/** Native `<select>` with a custom chevron; the empty first option acts as the placeholder. */
export function SelectField({
  name,
  label,
  error,
  required,
  options,
  placeholder = label,
  ...select
}: SelectFieldProps) {
  const { id, errorId, control } = fieldA11y(name, error);
  return (
    <FieldShell id={id} label={label} errorId={errorId} error={error}>
      <div className="relative">
        <select
          {...select}
          {...control}
          id={id}
          name={name}
          required={required}
          className={`${CONTROL_CLASS} appearance-none pr-10 invalid:text-brand-black/50`}
        >
          <option value="">{required ? `${placeholder}*` : placeholder}</option>
          {options.map((option) => (
            <option key={option} value={option} className="text-brand-black">
              {option}
            </option>
          ))}
        </select>
        <svg
          viewBox="0 0 12 12"
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-4 size-3 -translate-y-1/2"
        >
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
    </FieldShell>
  );
}
