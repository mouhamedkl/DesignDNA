import { Geist, Geist_Mono as Mono } from "next/font/google";
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html dir="ltr"><body style={{ color: "#18181b" }}>{children}</body></html>;
}
