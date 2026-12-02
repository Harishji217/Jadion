import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICE_ROUTES, SITE_CONFIG } from "@/data/jadion";
import { ServiceLandingView } from "@/components/ServiceLandingView";

export function generateStaticParams() {
  return SERVICE_ROUTES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_ROUTES.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: SITE_CONFIG.tagline,
    };
  }

  const canonicalUrl = `${SITE_CONFIG.url}/services/${service.slug}`;

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: canonicalUrl,
      siteName: SITE_CONFIG.brandName,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: "/brand/jadion-logo-light.png",
          width: 878,
          height: 332,
          alt: `${service.title} by ${SITE_CONFIG.brandName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: ["/brand/jadion-logo-light.png"],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICE_ROUTES.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const serviceUrl = `${SITE_CONFIG.url}/services/${service.slug}`;

  const serviceAndFaqJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description: service.metaDescription,
        url: serviceUrl,
        provider: {
          "@type": "ProfessionalService",
          name: SITE_CONFIG.brandName,
          url: SITE_CONFIG.url,
          email: SITE_CONFIG.email,
          telephone: SITE_CONFIG.phoneE164,
        },
        areaServed: SITE_CONFIG.areaServed,
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceAndFaqJsonLd),
        }}
      />
      <ServiceLandingView service={service} />
    </>
  );
}
