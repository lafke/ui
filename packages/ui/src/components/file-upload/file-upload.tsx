import { ArrowUp } from "lucide-react";
import { useRef, useState, type DragEvent } from "react";
import { cn } from "../../utils/cn";
import { Button } from "../button";
import { Progress } from "../progress";

export interface FileUploadProps {
  title?: string;
  hint?: string;
  accept?: string;
  multiple?: boolean;
  /** Called with the dropped or chosen files. */
  onFiles?: (files: File[]) => void;
  /** Name of the file being uploaded. Shows progress instead of the button. */
  uploading?: { name: string; percent: number } | null;
  error?: string;
  /** Label of the button while `error` is shown. */
  retryLabel?: string;
  /** Shown when a dropped file is not one `accept` allows. */
  rejectedLabel?: string;
  disabled?: boolean;
  className?: string;
}

/** The same rule as the file dialog, which a drop otherwise skips. */
function isAccepted(file: File, accept: string) {
  return accept.split(",").some((part) => {
    const type = part.trim().toLowerCase();
    if (type.startsWith(".")) return file.name.toLowerCase().endsWith(type);
    if (type.endsWith("/*")) return file.type.startsWith(type.slice(0, -1));
    return file.type === type;
  });
}

export function FileUpload({
  title = "Drop files here",
  hint,
  accept,
  multiple,
  onFiles,
  uploading,
  error,
  retryLabel = "Try again",
  rejectedLabel,
  disabled,
  className,
}: FileUploadProps) {
  const input = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const [rejected, setRejected] = useState(false);
  const blocked = disabled || Boolean(uploading);
  const problem =
    error ??
    (rejected ? (rejectedLabel ?? `Only these file types are accepted: ${accept}`) : undefined);

  function receive(files: File[]) {
    if (!files.length) return;
    const allowed = accept ? files.filter((file) => isAccepted(file, accept)) : files;
    setRejected(allowed.length < files.length);
    if (allowed.length) onFiles?.(multiple ? allowed : allowed.slice(0, 1));
  }

  function drop(event: DragEvent) {
    event.preventDefault();
    setDragging(false);
    if (!blocked) receive([...event.dataTransfer.files]);
  }

  return (
    <div
      className={cn(
        "lafke-upload flex flex-col items-center gap-2 box-border p-6 border border-solid border-lafke-line rounded-md bg-lafke-canvas text-lafke-default font-lafke-sans text-center data-[dragging]:border-lafke-primary data-[invalid]:border-lafke-danger data-[disabled]:bg-lafke-surface-disabled data-[disabled]:text-lafke-disabled group/upload",
        className,
      )}
      data-dragging={dragging ? "" : undefined}
      data-invalid={problem ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      onDragOver={(event) => {
        // Always cancelled, or the browser would open a file that is let go here.
        event.preventDefault();
        if (blocked) event.dataTransfer.dropEffect = "none";
        else if (event.dataTransfer.types.includes("Files")) setDragging(true);
      }}
      onDragLeave={(event) => {
        // Moving onto a child leaves its parent too.
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false);
      }}
      onDrop={drop}
    >
      <ArrowUp
        size={20}
        className="lafke-upload__icon text-lafke-muted group-data-disabled/upload:text-lafke-disabled"
        aria-hidden="true"
      />
      <p className="lafke-upload__title m-0 mt-1 text-sm font-medium">
        {uploading ? `Uploading ${uploading.name}…` : title}
      </p>
      {hint ? (
        <p className="lafke-upload__hint m-0 mb-2 text-lafke-muted text-xs group-data-disabled/upload:text-lafke-disabled">
          {hint}
        </p>
      ) : null}
      {uploading ? (
        <Progress
          aria-label={`Uploading ${uploading.name}`}
          value={uploading.percent}
          className="lafke-upload__progress w-full"
          showValue
        />
      ) : (
        <Button
          size="small"
          tone={disabled ? "secondary" : "primary"}
          disabled={disabled}
          onClick={() => input.current?.click()}
        >
          {error ? retryLabel : "Choose files"}
        </Button>
      )}
      {problem ? (
        <p className="lafke-upload__error m-0 text-lafke-danger text-xs" role="alert">
          {problem}
        </p>
      ) : null}
      <input
        ref={input}
        type="file"
        hidden
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={(event) => {
          receive([...(event.target.files ?? [])]);
          event.target.value = "";
        }}
      />
    </div>
  );
}
