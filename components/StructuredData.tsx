export default function StructuredData() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'HealthClub',
    name: "Ally's Gym",
    description:
      "Premium fitness center in DHA Phase 1 Lahore. Well-maintained, professional gym offering strength training, cardio, weight loss programs, and muscle building.",
    url: 'https://allysgym.com',
    telephone: '+92 333 4551887',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'F, Commercial Area, Sector F',
      addressLocality: 'DHA Phase 1',
      addressRegion: 'Lahore',
      addressCountry: 'PK',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 31.4697,
      longitude: 74.2728,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '06:00',
        closes: '22:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Sunday',
        opens: '08:00',
        closes: '20:00',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      bestRating: '5',
      ratingCount: '150',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
