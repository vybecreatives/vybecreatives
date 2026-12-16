import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter, HeadContent, Scripts, type ErrorComponentProps } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import { useEffect, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[75vh] items-center justify-center px-5 py-32 text-center">
      <div className="max-w-xl">
        <p className="eyebrow text-brand-orange">404 / Wrong turn</p>
        <h1 className="display-page mt-6 text-cream">Not this<br />page.</h1>
        <p className="mx-auto mt-6 max-w-md text-sm leading-6 text-cream/55">The page you’re looking for doesn’t exist or has moved. The good stuff is still right here.</p>
        <Link to="/" className="mt-8 inline-flex rounded-full bg-brand-orange px-6 py-3 text-xs font-bold tracking-[0.12em] text-ink uppercase hover:bg-brand-gold">Back to home</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <div className="flex min-h-[75vh] items-center justify-center px-5 py-32 text-center">
      <div className="max-w-md">
        <p className="eyebrow text-brand-orange">Something interrupted the experience</p>
        <h1 className="mt-6 font-display text-5xl font-semibold tracking-[-0.05em] text-cream">This page didn’t load.</h1>
        <p className="mt-4 text-sm leading-6 text-cream/55">Try again, or head back home and pick up from there.</p>
        <div className="mt-8 flex justify-center gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="rounded-full bg-brand-orange px-6 py-3 text-xs font-bold tracking-[0.12em] text-ink uppercase">Try again</button>
          <a href="/" className="rounded-full border border-cream/20 px-6 py-3 text-xs font-bold tracking-[0.12em] text-cream uppercase">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Vybe Creatives — Branding, Design & Digital Experiences" },
      { name: "description", content: "Vybe Creatives builds bold brands, powerful visuals, and digital experiences through strategy, design, content, and motion." },
      { name: "author", content: "Vybe Creatives" },
      { property: "og:title", content: "Vybe Creatives — Create the Vybe" },
      { property: "og:description", content: "Ideas into identity. Creativity into impact." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;750;800&family=IBM+Plex+Mono:wght@400;500&family=Manrope:wght@400;500;600;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return <html lang="en"><head><HeadContent /></head><body>{children}<Scripts /></body></html>;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <SiteHeader />
        <main><Outlet /></main>
        <SiteFooter />
      </MotionConfig>
    </QueryClientProvider>
  );
}
