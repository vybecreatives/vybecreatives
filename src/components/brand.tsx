import whiteLogo from "@/assets/vybe-horizontal-white.png.asset.json";
import blackLogo from "@/assets/vybe-horizontal-black.png.asset.json";
import verticalLogo from "@/assets/vybe-vertical-black.png.asset.json";
import icon from "@/assets/vybe-icon.png.asset.json";
import { cn } from "@/lib/utils";

export function BrandLogo({ tone = "white", className }: { tone?: "white" | "black"; className?: string }) {
  const logo = tone === "white" ? whiteLogo : blackLogo;
  return <img src={logo.url} width={428} height={144} alt="Vybe Creatives" className={cn("h-auto w-40 object-contain", className)} />;
}

export function BrandVertical({ className }: { className?: string }) {
  return <img src={verticalLogo.url} width={397} height={413} alt="Vybe Creatives" loading="lazy" className={cn("h-auto w-56", className)} />;
}

export function BrandIcon({ className, eager = false }: { className?: string; eager?: boolean }) {
  return (
    <img
      src={icon.url}
      width={397}
      height={307}
      alt=""
      aria-hidden="true"
      loading={eager ? undefined : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      className={className}
    />
  );
}
