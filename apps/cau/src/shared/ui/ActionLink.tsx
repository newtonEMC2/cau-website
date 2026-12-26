import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

const variants = {
  gold: "bg-gold text-wine-950 before:bg-cream",
  outline: "text-current inset-ring-2 inset-ring-current before:bg-ember hover:text-cream",
  ink: "bg-carton-ink text-kraft-pale before:bg-tomato",
} as const;

interface ActionLinkProps {
  href: string;
  icon?: IconName;
  variant?: keyof typeof variants;
  className?: string;
  children: ReactNode;
}

/** The site's button. On hover, a second colour fills it from the bottom, like light coming under a door. */
export function ActionLink({ href, icon, variant = "gold", className = "", children }: ActionLinkProps) {
  const classes = `action-link ${variants[variant]} ${className}`;
  const content = (
    <>
      {icon && <Icon name={icon} />}
      <span>{children}</span>
    </>
  );

  return href.startsWith("/") ? (
    <Link href={href} className={classes}>
      {content}
    </Link>
  ) : (
    <a href={href} className={classes}>
      {content}
    </a>
  );
}
