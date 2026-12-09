"use client";

import { useEffect, useId, useRef, type ComponentProps, type ReactNode } from "react";
import type { FormState } from "@/lib/form-state";
import { Icon } from "../icons";
import { cx } from "../ui";

const inputBase =
  "block w-full rounded-xl border bg-white px-4 py-3 text-base text-teal-950 shadow-sm transition placeholder:text-muted/60 focus:border-teal-600 focus:outline-none focus:ring-4 focus:ring-teal-200";

type FieldProps = {
  label: ReactNode;
  name: string;
  state: FormState;
  required?: boolean;
  hint?: string;
  className?: string;
};

function useFieldIds(name: string) {
  const id = useId();
  return { inputId: `${id}-${name}`, errorId: `${id}-${name}-error`, hintId: `${id}-${name}-hint` };
}

function Label({ htmlFor, children, required }: { htmlFor: string; children: ReactNode; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold text-teal-900">
      {children}
      {required ? (
        <span className="ml-0.5 text-red-700" aria-hidden>
          *
        </span>
      ) : null}
    </label>
  );
}

function Help({ id, error, hint }: { id: { errorId: string; hintId: string }; error?: string; hint?: string }) {
  return (
    <>
      {hint ? (
        <p id={id.hintId} className="mt-1 text-xs text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={id.errorId} className="mt-1 flex items-center gap-1 text-sm font-medium text-red-700">
          <Icon name="alert" className="size-4 shrink-0" />
          {error}
        </p>
      ) : null}
    </>
  );
}

function describedBy(ids: { errorId: string; hintId: string }, error?: string, hint?: string) {
  return [hint && ids.hintId, error && ids.errorId].filter(Boolean).join(" ") || undefined;
}

export function TextField({
  label,
  name,
  state,
  required,
  hint,
  className,
  ...input
}: FieldProps & Omit<ComponentProps<"input">, "name" | "required">) {
  const ids = useFieldIds(name);
  const error = state.errors?.[name];
  return (
    <div className={className}>
      <Label htmlFor={ids.inputId} required={required}>
        {label}
      </Label>
      <input
        id={ids.inputId}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(ids, error, hint)}
        className={cx(inputBase, error ? "border-red-600" : "border-teal-200")}
        {...input}
      />
      <Help id={ids} error={error} hint={hint} />
    </div>
  );
}

export function TextArea({
  label,
  name,
  state,
  required,
  hint,
  className,
  ...input
}: FieldProps & Omit<ComponentProps<"textarea">, "name" | "required">) {
  const ids = useFieldIds(name);
  const error = state.errors?.[name];
  return (
    <div className={className}>
      <Label htmlFor={ids.inputId} required={required}>
        {label}
      </Label>
      <textarea
        id={ids.inputId}
        name={name}
        required={required}
        rows={6}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(ids, error, hint)}
        className={cx(inputBase, "resize-y", error ? "border-red-600" : "border-teal-200")}
        {...input}
      />
      <Help id={ids} error={error} hint={hint} />
    </div>
  );
}

export function SubmitButton({ children, pending }: { children: ReactNode; pending: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-teal-800 px-8 font-semibold text-ivory shadow-sm transition-colors hover:bg-teal-700 disabled:cursor-wait disabled:opacity-70"
    >
      {pending ? (
        <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-ivory/40 border-t-ivory" />
      ) : null}
      {children}
    </button>
  );
}

/** Announces the result of a submission to everyone, including screen-reader users. */
export function FormMessage({ state }: { state: FormState }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state.status !== "idle") ref.current?.focus();
  }, [state]);
  return (
    <div ref={ref} tabIndex={-1} role="status" aria-live="polite" className="focus:outline-none">
      {state.status === "success" ? (
        <p className="flex items-start gap-2 rounded-2xl border border-teal-200 bg-teal-50 p-4 font-medium text-teal-900">
          <Icon name="check" className="mt-0.5 size-5 shrink-0 text-teal-600" />
          {state.message}
        </p>
      ) : state.status === "error" ? (
        <p className="flex items-start gap-2 rounded-2xl border border-red-200 bg-red-50 p-4 font-medium text-red-800">
          <Icon name="alert" className="mt-0.5 size-5 shrink-0" />
          {state.message}
        </p>
      ) : null}
    </div>
  );
}

/** Invisible field that people never fill in but spam bots do. */
export function Honeypot({ name }: { name: string }) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Should be Empty:
        <input type="text" name={name} tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}
