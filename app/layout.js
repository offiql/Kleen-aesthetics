import "./style.css";

const websiteUrl = "https://www.kleenaesthetics.in";

const title =
  "KLEEN Aesthetics | Dr. Harleen Kaur Chatrath, Dehradun";

const description =
  "Personalised skin, hair, laser and wellness consultations at KLEEN Aesthetics, Dehradun.";

export const metadata = {
  metadataBase: new URL(websiteUrl),

  title,
  description,

  applicationName: "KLEEN Aesthetics",

  keywords: [
    "KLEEN Aesthetics",
    "Dr. Harleen Kaur Chatrath",
    "Skin Clinic Dehradun",
    "Aesthetic Clinic Dehradun",
    "Skin Treatments",
    "Hair Treatments",
    "Laser Treatments",
    "Wellness",
  ],

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title,
    description,
    url: websiteUrl,
    siteName: "KLEEN Aesthetics",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "KLEEN Aesthetics - Skin, Hair, Laser & Wellness",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default function Layout({ children }) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}