import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export const buttonBase =
  "group/btn inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-3.5 text-[15px] xs:gap-2.5 xs:px-6 transition-[background-color,color,scale,box-shadow] duration-300 ease-out-soft active:scale-[0.97]";

export const buttonStyles = {
  primary: "bg-ink text-bg font-medium hover:bg-white hover:shadow-[0_0_2.5rem_rgb(169_193_255/0.45)]",
  secondary: "glass text-ink hover:bg-white/10",
};

type Props = {
  variant?: keyof typeof buttonStyles;
  children: ReactNode;
  href: string;
} & Omit<ComponentProps<"a">, "href">;

export function Button({ variant = "secondary", className = "", href, children, ...props }: Props) {
  const cls = `${buttonBase} ${buttonStyles[variant]} ${className}`;
  const native = "download" in props || /^(https?:|mailto:)/.test(href);
  if (native) {
    const external = href.startsWith("http");
    return (
      <a data-lit href={href} className={cls} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link data-lit href={href} className={cls} {...props}>
      {children}
    </Link>
  );
}
