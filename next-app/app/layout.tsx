import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ServiceWorker } from "@/components/service-worker";
export const metadata: Metadata = { title: "GPT-5 mini", description: "A focused AI workspace for writing, learning and problem solving.", manifest: "/manifest.webmanifest", applicationName: "GPT-5 mini", appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "GPT-5 mini" }, icons: { icon: "/icon.svg", apple: "/icon.svg" } };
export const viewport: Viewport = { themeColor: "#101114", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}<ServiceWorker /></body></html>; }