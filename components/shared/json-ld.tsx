/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import Script from 'next/script';

interface JsonLdProps {
  type: 'Dentist' | 'LocalBusiness' | 'Organization' | 'FAQPage' | 'BreadcrumbList' | 'BlogPosting';
  data: any;
}

export function JsonLd({ type, data }: JsonLdProps) {
  let schema: any = {
    '@context': 'https://schema.org',
  };

  if (type === 'Dentist') {
    schema = {
      ...schema,
      '@type': 'Dentist',
      name: data.name || 'Fiji Dental Care',
      image: data.image || 'https://fijidentalcare.in/images/logo.png',
      '@id': 'https://fijidentalcare.in/#dentist',
      url: 'https://fijidentalcare.in',
      telephone: '+91 94421 57174',
      priceRange: '₹₹',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'M579, Vruksha Plaza, Shop no. 4, Rayakotta Housing Board, Phase 10',
        addressLocality: 'Hosur',
        addressRegion: 'Tamil Nadu',
        postalCode: '635109',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '12.7233',
        longitude: '77.8302',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '11:00',
          closes: '20:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Tuesday'],
          opens: '16:00',
          closes: '20:00',
        },
      ],
      sameAs: [
        'https://facebook.com/fijidentalcare',
        'https://instagram.com/fijidentalcare',
      ],
    };
  } else if (type === 'FAQPage') {
    schema = {
      ...schema,
      '@type': 'FAQPage',
      mainEntity: data.faqs.map((faq: any) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    };
  } else if (type === 'BreadcrumbList') {
    schema = {
      ...schema,
      '@type': 'BreadcrumbList',
      itemListElement: data.items.map((item: any, index: number) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: item.url,
      })),
    };
  } else {
    schema = {
      ...schema,
      ...data,
    };
  }

  return (
    <Script
      id={`schema-${type.toLowerCase()}`}
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
export default JsonLd;
