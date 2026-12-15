type PilotSuccessProps = {
  className?: string;
};

export function PilotSuccess({ className = "" }: PilotSuccessProps) {
  return (
    <div className={`pilot-success ${className}`.trim()} role="status" aria-live="polite">
      <span className="pilot-success-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" focusable="false">
          <circle cx="8.5" cy="9.5" r="1" />
          <circle cx="15.5" cy="9.5" r="1" />
          <path d="M7.5 14c1.1 1.5 2.6 2.2 4.5 2.2s3.4-.7 4.5-2.2" />
        </svg>
      </span>
      <span className="pilot-success-copy">
        <strong>See you soon.</strong>
        <span>We&apos;ll save you a spot.</span>
      </span>
    </div>
  );
}
