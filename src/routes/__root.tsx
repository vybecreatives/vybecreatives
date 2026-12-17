import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter, useRouterState, HeadContent, Scripts, type ErrorComponentProps } from "@tanstack/react-router";
import { MotionConfig, motion } from "motion/react";
import { useEffect, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { buildStudioJsonLd, DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo";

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
      { name: "theme-color", content: "#161412" },
      { title: "Vybe Creatives | Creative & Digital Studio in Bangalore" },
      { name: "description", content: "Vybe Creatives is a creative technology studio in BTM Layout, Bengaluru building distinctive brands, high-craft websites, UI/UX, AI agents, and mobile apps." },
      { name: "author", content: "Vybe Creatives" },
      { property: "og:title", content: "Vybe Creatives | Creative & Digital Studio in Bangalore" },
      { property: "og:description", content: "Creative thinking. Distinctive design. Intelligent technology." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800&family=IBM+Plex+Mono:wght@400;500&family=Manrope:wght@400;500;600;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const studioSchema = JSON.stringify(buildStudioJsonLd());
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: studioSchema }} />
      </head>
      <body className="relative bg-background text-foreground antialiased">
        <div className="surface-grain pointer-events-none fixed inset-0 z-50 opacity-50" aria-hidden="true" />
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [pathname]);

  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <SiteHeader />
        <motion.main
          key={pathname}
          initial={{ opacity: 0.92, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.main>
        <SiteFooter />
      </MotionConfig>
    </QueryClientProvider>
  );
}
