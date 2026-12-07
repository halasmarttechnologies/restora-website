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

/** A choice in a select: a plain string (shown and sent as is) or a value with its label. */
export type SelectOption = string | { readonly value: string; readonly label: string };

/** Choices shown under a heading (`<optgroup>`), e.g. "Morning". */
export interface SelectGroup {
  readonly group: string;
  readonly options: readonly SelectOption[];
}

export type SelectFieldProps = FieldBaseProps &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, "name"> & {
    readonly options: readonly (SelectOption | SelectGroup)[];
    /** Text of the empty first option; defaults to the label. */
    readonly placeholder?: string;
  };
