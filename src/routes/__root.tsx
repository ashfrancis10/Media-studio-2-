import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";

const APP_NAME = "The Media Studio";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "The Media Studio — North Devon" },
      {
        name: "description",
        content:
          "The Media Studio is a North Devon content studio for businesses, places and events. Films, social media, strategy and creative direction.",
      },
      { name: "theme-color", content: "#212325" },
    ],
    links: [
      { rel: "icon", type: "image/png", href: "/brand-logo.png" },
      { rel: "stylesheet", href: appCss },
      { rel: "preload", href: "/fonts/bodoni-moda-latin.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: () => (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});

export { APP_NAME };
