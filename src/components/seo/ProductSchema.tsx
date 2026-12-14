import React from 'react';
import site from '../../config/site';
import { getPathConfig } from '../../config/paths';

/**
 * ProductSchema
 *
 * Renders JSON-LD Service schema for search engines,
 * describing WANFORGE engineering & product services.
 *
 * @see https://schema.org/Service
 */
export const ProductSchema: React.FC = () => {
  const { company } = site;
  const { siteUrl } = getPathConfig();

  const schema = {
    '@context': 'https://schema.org' as const,
    '@type': 'Service' as const,
    name: company.name,
    image: `${siteUrl}/images/og-default.jpg`,
    description: company.shortDescription,
    provider: {
      '@type': 'Organization' as const,
      name: company.name,
      url: siteUrl,
    },
    areaServed: 'ID',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};
