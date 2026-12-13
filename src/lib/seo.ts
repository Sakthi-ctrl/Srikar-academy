import type { Metadata } from "next";
import { ACADEMY_INFO } from "@/lib/brand";
import type { BlogPost, Course } from "@/lib/types";

export function buildPageMetadata(options: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = `${ACADEMY_INFO.siteUrl}${options.path}`;
  const ogImage = options.image || "/images/hero-students.jpg";

  return {
    title: options.title,
    description: options.description,
    alternates: {
      canonical: options.path,
    },
    openGraph: {
      title: options.title,
      description: options.description,
      url,
      siteName: ACADEMY_INFO.name,
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 675,
          alt: options.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: options.title,
      description: options.description,
      images: [ogImage],
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: ACADEMY_INFO.name,
    alternateName: ACADEMY_INFO.legalName,
    url: ACADEMY_INFO.siteUrl,
    logo: `${ACADEMY_INFO.siteUrl}${ACADEMY_INFO.assets.logoHorizontal}`,
    telephone: ACADEMY_INFO.phoneDisplay,
    email: ACADEMY_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "2nd Floor, MM Towers, 1083, 3rd Street, Cross Cut Road, Gandhipuram",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      postalCode: "641012",
      addressCountry: "IN",
    },
    sameAs: [ACADEMY_INFO.social.facebook, ACADEMY_INFO.social.instagram],
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${ACADEMY_INFO.siteUrl}${item.path}`,
    })),
  };
}

export function buildCourseJsonLd(course: Course) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.shortDescription,
    provider: {
      "@type": "Organization",
      name: ACADEMY_INFO.name,
      sameAs: ACADEMY_INFO.siteUrl,
    },
    educationalLevel: course.level,
    timeRequired: course.duration,
  };
}

export function buildArticleJsonLd(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: {
      "@type": "Organization",
      name: post.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: ACADEMY_INFO.name,
      logo: {
        "@type": "ImageObject",
        url: `${ACADEMY_INFO.siteUrl}${ACADEMY_INFO.assets.logoHorizontal}`,
      },
    },
  };
}
