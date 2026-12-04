import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {title:"FORM — Tactile Objects",description:"A laboratory for physical-feeling digital interactions."};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>{children}</body></html>;
}
