import { ArrowUp } from "lucide-react";
import { useRef, useState, type DragEvent } from "react";
import { cx } from "../../utils/cx";
import { Button } from "../button";
import { Progress } from "../progress";
import "./file-upload.css";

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
  disabled?: boolean;
  className?: string;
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
  disabled,
  className,
}: FileUploadProps) {
  const input = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  function drop(event: DragEvent) {
    event.preventDefault();
    setDragging(false);
    if (disabled) return;
    const files = [...event.dataTransfer.files];
    if (files.length) onFiles?.(files);
  }

  return (
    <div
      className={cx("lafke-upload", className)}
      data-dragging={dragging ? "" : undefined}
      data-invalid={error ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      onDragOver={(event) => {
        event.preventDefault();
        if (!disabled) setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={drop}
    >
      <ArrowUp size={20} className="lafke-upload__icon" aria-hidden="true" />
      <p className="lafke-upload__title">{uploading ? `Uploading ${uploading.name}…` : title}</p>
      {hint ? <p className="lafke-upload__hint">{hint}</p> : null}
      {uploading ? (
        <Progress
          aria-label={`Uploading ${uploading.name}`}
          value={uploading.percent}
          className="lafke-upload__progress"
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
      {error ? (
        <p className="lafke-upload__error" role="alert">
          {error}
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
          const files = [...(event.target.files ?? [])];
          if (files.length) onFiles?.(files);
          event.target.value = "";
        }}
      />
    </div>
  );
}
