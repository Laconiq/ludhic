import type { ButtonHTMLAttributes, ComponentChildren } from 'preact';
import { gamingButtonClass, type GamingButtonSize } from '@/lib/ui';

type ButtonOnlyProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: undefined;
  external?: never;
};

type LinkProps = {
  href: string;
  external?: boolean;
  children?: ComponentChildren;
};

type GamingButtonProps = (ButtonOnlyProps | LinkProps) & {
  size?: GamingButtonSize;
  className?: string;
};

// Variante Preact de GamingButton.astro : nécessaire dans les îlots (FilterBar,
// GameGrid) qui utilisent `onClick`, impossible à exprimer dans un composant
// .astro purement serveur.
export default function GamingButton({ href, external, size, className, children, ...props }: GamingButtonProps) {
  const classes = gamingButtonClass(size, className);

  if (href) {
    return (
      <a href={href} class={classes} {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>
        {children}
      </a>
    );
  }

  return (
    <button class={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
