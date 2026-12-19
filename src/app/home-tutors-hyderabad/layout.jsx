const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.bookmyprofessional.com";

export const metadata = {
  title: "Home Tutors in Hyderabad",
  description: "Find a tutor in Hyderabad on BookMyProfessional. See each tutor's subjects, experience and hourly price, and book a session online.",
  alternates: {
    canonical: `${SITE_URL}/home-tutors-hyderabad`,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/home-tutors-hyderabad`,
    siteName: "Book My Professional",
    title: "Home Tutors in Hyderabad",
    description: "Tutors on BookMyProfessional who serve Hyderabad, with subjects, experience and hourly prices shown before you book.",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Home Tutors in Hyderabad — Book My Professional",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Home Tutors in Hyderabad",
    description: "Tutors on BookMyProfessional who serve Hyderabad, with subjects, experience and hourly prices shown before you book.",
    images: [`${SITE_URL}/og-image.png`],
  },
};

export default function HomeTutorsHyderabadLayout({ children }) {
  return children;
}
