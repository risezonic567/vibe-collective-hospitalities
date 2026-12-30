import { Open_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { BackToTop } from "@/components/ui/BackToTop";
import { BalloonScroll } from "@/components/ui/BalloonScroll";
import { site } from "@/config/site";
import EnquiryPopup from "@/components/ui/EnquiryPopup";
const openSans = Open_Sans({
    variable: "--font-open-sans",
    subsets: ["latin"],
    display: "swap",
});

export const viewport = {
    themeColor: "#1d3347",
    width: "device-width",
    initialScale: 1,
};
export const metadata = {
    metadataBase: new URL(site.url),
    title: {
        default: "Vibe Collective Hospitality | Luxury Hospitality & Celebrations",
        template: "%s | Vibe Collective Hospitality",
    },
    description: "Curators of ultra-luxury destination weddings, bespoke corporate conclaves, and private estate hospitality across royal palaces and global retreats.",
    keywords: [
        "luxury weddings",
        "destination wedding planner",
        "bespoke hospitality",
        "Udaipur royal wedding",
        "high-end event production",
        "private estate stays",
        "Vibe Collective",
    ],
    authors: [{ name: site.name }],
    creator: site.name,
    openGraph: {
        type: "website",
        locale: "en_US",
        url: site.url,
        title: "Vibe Collective Hospitality | Luxury Hospitality & Celebrations",
        description: "Curators of ultra-luxury destination weddings, bespoke corporate conclaves, and private estate hospitality across royal palaces and global retreats.",
        siteName: site.name,
    },
    twitter: {
        card: "summary_large_image",
        title: "Vibe Collective Hospitality | Luxury Hospitality & Celebrations",
        description: "Curators of ultra-luxury destination weddings, bespoke corporate conclaves, and private estate hospitality.",
    },
       robots: {
        index: true,
        follow: true,
    },
    icons: {
        icon: [
            { url: "/favicon.ico", sizes: "any" },
            { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
            { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        ],
        apple: "/apple-touch-icon.png",
    },
    manifest: "/site.webmanifest",
};
export default function RootLayout({ children, }) {
    return (<html lang="en" data-scroll-behavior="smooth" className={`${openSans.variable} h-full scroll-smooth`}>
        <body suppressHydrationWarning className="min-h-full flex flex-col font-sans bg-[#f7f3ec] text-[#14202b] antialiased selection:bg-[#b8975a] selection:text-[#14202b]">
            <BalloonScroll />
            <Navbar />
            <main id="main-content" className="flex-1 focus:outline-none">
                {children}
            </main>
            <Footer />
            <WhatsAppButton />
            <BackToTop />
            <EnquiryPopup />
        </body>
    </html>);
}
