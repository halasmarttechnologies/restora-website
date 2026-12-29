import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

/** Shared by every field: the accessible label (also shown as placeholder) and any error. */
interface FieldBaseProps {
  readonly name: string;
  readonly label: string;
  readonly error?: string | undefined;
}

export type TextFieldProps = FieldBaseProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "placeholder">;

export type TextAreaFieldProps = FieldBaseProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "name" | "placeholder">;

export type SelectFieldProps = FieldBaseProps &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, "name"> & {
    /** The choices, each shown and sent as written. */
    readonly options: readonly string[];
    /** Text of the empty first option; defaults to the label. */
    readonly placeholder?: string;
  };
