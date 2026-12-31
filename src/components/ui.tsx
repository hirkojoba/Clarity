import type { ButtonHTMLAttributes, ReactNode } from "react";

/** The small shared component system Clarity is built from.
 *  Every piece here is live in the demo, so a second product
 *  built on it would feel like the same family on day one. */

export function Button({
  variant = "secondary",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
}) {
  const style =
    variant === "primary"
      ? { background: "var(--accent)", borderColor: "var(--accent)", color: "#fff" }
      : variant === "ghost"
        ? { borderColor: "transparent" }
        : undefined;
  return <button className="btn" style={style} {...props} />;
}

export function Tag({ warm, children }: { warm?: boolean; children: ReactNode }) {
  return <span className={`tag${warm ? " warm" : ""}`}>{children}</span>;
}

export function Chip({
  pressed,
  children,
  onClick,
}: {
  pressed?: boolean;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <button className="chip" aria-pressed={!!pressed} onClick={onClick}>
      {children}
    </button>
  );
}

export function SkeletonCard({ widths = [26, 82, 52] }: { widths?: number[] }) {
  return (
    <div className="skel" aria-hidden="true">
      {widths.map((w, i) => (
        <i key={i} style={{ width: `${w}%` }} />
      ))}
    </div>
  );
}

export function EmptyState({
  title,
  children,
  action,
}: {
  title: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="empty">
      <b>{title}</b>
      {children}
      {action ? (
        <>
          <br />
          <br />
          {action}
        </>
      ) : null}
    </div>
  );
}

export function Toast({ children }: { children: ReactNode }) {
  return <span className="toast">{children}</span>;
}
