export const metadata = { title: "Multi-tenant SaaS", description: "Square 1 AI Project" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
