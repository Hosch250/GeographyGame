import type { ElementType, HTMLAttributes, ReactNode } from "react";

type Props = HTMLAttributes<HTMLElement> & { as?: ElementType; children?: ReactNode };

/** Blurred translucent surface that floats over the map. */
export function GlassPanel({ as: Component = "div", className, ...rest }: Props) {
  return <Component className={`glass ${className ?? ""}`} {...rest} />;
}
