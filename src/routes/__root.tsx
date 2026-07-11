import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { PageShell } from "@/components/site-nav";


function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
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
      { title: "NIGHTSTATE RP — Polski serwer RedM Roleplay" },
      { name: "description", content: "NIGHTSTATE — największy polski serwer RedM Roleplay. Wciel się w rewolwerowca, szeryfa lub poszukiwacza złota na Dzikim Zachodzie." },
      { property: "og:site_name", content: "NIGHTSTATE RP" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/9a3ee507-f8f6-4d25-8777-f29915484f8c" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/9a3ee507-f8f6-4d25-8777-f29915484f8c" },
      { name: "theme-color", content: "#0f0a08" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preload", as: "font", href: "/fonts/RDRLino-Regular.ttf", type: "font/ttf", crossOrigin: "anonymous" },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { rel: "icon", href: "/icon-512.png", type: "image/png", sizes: "512x512" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "manifest", href: "/manifest.webmanifest" },
    ],
    scripts: [
      // Critical fallback CSS injected inline: if src/styles.css fails to
      // load (e.g. Tailwind transform 500) the page still renders with a
      // dark background and readable text instead of a blank white screen.
      {
        // Rendered as <script>...</script> — swap to a style tag at runtime.
        children: `(function(){var s=document.createElement('style');s.setAttribute('data-fallback','1');s.textContent='html,body{background:#0f0a08;color:#e8dcc8;font-family:"RDRLino Fallback",Georgia,serif;margin:0}';document.head.appendChild(s);if(document.fonts&&document.fonts.load){document.fonts.load('1em "RDRLino"').then(function(){document.documentElement.classList.add('fonts-loaded');}).catch(function(){});}})();`,
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://nightstate-saloon-showcase.lovable.app/#organization",
              name: "NIGHTSTATE RP",
              url: "https://nightstate-saloon-showcase.lovable.app/",
              logo: "https://nightstate-saloon-showcase.lovable.app/icon-512.png",
              description: "Polski serwer RedM Roleplay w klimacie Dzikiego Zachodu.",
            },
            {
              "@type": "WebSite",
              "@id": "https://nightstate-saloon-showcase.lovable.app/#website",
              url: "https://nightstate-saloon-showcase.lovable.app/",
              name: "NIGHTSTATE RP",
              inLanguage: "pl-PL",
              publisher: { "@id": "https://nightstate-saloon-showcase.lovable.app/#organization" },
            },
          ],
        }),
      },
    ],
  }),



  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <PageShell>
        <Outlet />
      </PageShell>
    </QueryClientProvider>
  );
}

