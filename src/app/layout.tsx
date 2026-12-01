import type { Metadata } from "next";
import "./styles.css";

export const metadata: Metadata = {
  title: "Stillroom — a little space for beautiful things",
  description: "A quiet place to find and save photographs you love.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
