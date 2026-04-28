export const metadata = { title: "CheapApps" };

// Root layout required by Next.js App Router.
// Actual <html>/<body> are rendered in [locale]/layout.tsx.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
