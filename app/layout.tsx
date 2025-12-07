import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FM Store - Servicio Técnico de Celulares en Córdoba",
  description: "Servicio técnico especializado en iPhone, Samsung, Motorola y más. Reparamos tu celular con seriedad, repuestos originales y garantía. Más de 10 años de experiencia en Córdoba.",
  keywords: ["reparación celulares", "servicio técnico celulares", "reparar iPhone Córdoba", "reparar Samsung Córdoba", "reparación pantalla", "cambio batería celular"],
  authors: [{ name: "FM Store" }],
  openGraph: {
    title: "FM Store - Servicio Técnico de Celulares en Córdoba",
    description: "Reparamos tu celular con seriedad, repuestos originales y garantía. Más de 10 años de experiencia en Córdoba.",
    url: "https://fmstore.com.ar",
    siteName: "FM Store",
    locale: "es_AR",
    type: "website",
    images: [
      {
        url: "/images/local-fm-store.jpg",
        width: 1200,
        height: 630,
        alt: "FM Store - Servicio técnico de celulares",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FM Store - Servicio Técnico de Celulares en Córdoba",
    description: "Reparamos tu celular con seriedad, repuestos originales y garantía. Más de 10 años de experiencia.",
    images: ["/images/local-fm-store.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        {/* Schema.org - LocalBusiness */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "FM Store",
              "description": "Servicio técnico especializado en reparación de celulares. iPhone, Samsung, Motorola y más. Más de 10 años de experiencia en Córdoba.",
              "image": "https://fmstore.com.ar/images/local-fm-store.jpg",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "José María Bedoya 546",
                "addressLocality": "Córdoba",
                "addressRegion": "Córdoba",
                "addressCountry": "AR"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "-31.4201",
                "longitude": "-64.1888"
              },
              "url": "https://fmstore.com.ar",
              "telephone": "+543512181280",
              "priceRange": "$$",
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  "opens": "10:00",
                  "closes": "13:30"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  "opens": "17:00",
                  "closes": "20:30"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": "Saturday",
                  "opens": "11:00",
                  "closes": "13:30"
                }
              ],
              "sameAs": [
                "https://www.instagram.com/fm.store.service/"
              ]
            }),
          }}
        />
        {/* Preparado para Google Analytics 4 */}
        {/* 
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XXXXXXXXXX');
            `,
          }}
        />
        */}

        {/* Preparado para Meta Pixel */}
        {/* 
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', 'YOUR_PIXEL_ID');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img height="1" width="1" style={{display:'none'}}
            src="https://www.facebook.com/tr?id=YOUR_PIXEL_ID&ev=PageView&noscript=1"
          />
        </noscript>
        */}
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
