import type { ReactNode } from "react";
import { useLocale } from "next-intl";

export function ParamGroup({ children }: { children: ReactNode }) {
  return <div className="my-7 border-t border-white/15">{children}</div>;
}

export function Param({
  name,
  type,
  required,
  defaultValue,
  children,
}: {
  name: string;
  type: string;
  required?: boolean;
  defaultValue?: string;
  children: ReactNode;
}) {
  const fr = useLocale() === "fr";
  return (
    <div className="border-b border-white/15 py-5">
      <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <code className="font-mono text-[15px] font-semibold text-gold-light">{name}</code>
        <span className="font-mono text-[14px] text-gr">{type}</span>
        {required && <span className="text-[14px] font-semibold text-[#ff8a84]">{fr ? "obligatoire" : "required"}</span>}
        {!required && defaultValue && (
          <span className="text-[14px] text-gr">
            {fr ? "par défaut" : "default"} <code className="font-mono text-gr-2">{defaultValue}</code>
          </span>
        )}
      </p>
      <div className="mt-2 text-[16px] leading-relaxed text-navy-50 [&_code]:rounded [&_code]:bg-white/[0.06] [&_code]:px-1 [&_code]:font-mono [&_code]:text-[0.88em] [&_code]:text-gold-light">
        {children}
      </div>
    </div>
  );
}
