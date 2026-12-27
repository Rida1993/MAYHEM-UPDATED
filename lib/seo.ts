import type { Metadata } from "next"
import { site } from "./site"

export function publicPage(path: string, title: string, description: string, image = "/mayhem-labo.png"): Metadata {
  const url = site + path
  const images = [new URL(image, site).href]
  return {
    title, description, alternates: { canonical: url }, robots: { index: true, follow: true },
    openGraph: { title, description, url, images, siteName: "Mayhem Labo", type: "website" },
    twitter: { card: "summary_large_image", title, description, images },
  }
}
