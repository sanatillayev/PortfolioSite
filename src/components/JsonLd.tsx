import { projects } from '@/data/projects'

const SITE = 'https://sanatillayev.com'

export default function JsonLd() {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE}/#person`,
    name: 'Bilol Sanatillaev',
    url: SITE,
    image: `${SITE}/opengraph-image`,
    email: 'sanatillayevbilol@gmail.com',
    jobTitle: 'iOS Engineer',
    description:
      'Freelance iOS engineer specializing in Swift, SwiftUI, and UIKit with 20+ shipped apps across fintech, healthtech, crypto, and logistics. Based in Tashkent, Uzbekistan and available for remote work worldwide.',
    knowsLanguage: ['en', 'ru', 'uz'],
    worksFor: {
      '@type': 'Organization',
      name: 'OVI Uzbekistan',
    },
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'Turin Polytechnic University in Tashkent',
      },
      {
        '@type': 'CollegeOrUniversity',
        name: 'Politecnico di Torino',
      },
    ],
    hasOccupation: {
      '@type': 'Occupation',
      name: 'iOS Engineer',
      occupationLocation: { '@type': 'City', name: 'Tashkent' },
      skills:
        'Swift, SwiftUI, UIKit, Clean Architecture, Core Bluetooth, Kotlin Multiplatform, iOS App Development',
    },
    knowsAbout: [
      'iOS Development',
      'Swift',
      'SwiftUI',
      'UIKit',
      'Clean Architecture',
      'Core Bluetooth',
      'Mobile App Development',
      'Kotlin Multiplatform',
      'Fintech',
      'HealthTech',
    ],
    sameAs: [
      'https://www.linkedin.com/in/sanatillayev/',
      'https://github.com/sanatillayev',
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Tashkent',
      addressCountry: 'UZ',
    },
    workLocation: {
      '@type': 'Place',
      name: 'Remote — worldwide',
    },
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE}/#website`,
    name: 'Bilol Sanatillaev — iOS Engineer',
    url: SITE,
    description:
      'Portfolio of Bilol Sanatillaev, freelance iOS engineer with 20+ shipped apps across fintech, healthtech, crypto, and logistics. Swift, SwiftUI, UIKit, Clean Architecture.',
    inLanguage: 'en',
    author: { '@id': `${SITE}/#person` },
  }

  // App portfolio as a list of SoftwareApplication entries.
  const appsSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Apps by Bilol Sanatillaev',
    itemListElement: projects
      .filter((p) => p.appStoreUrl || p.playStoreUrl)
      .map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'SoftwareApplication',
          name: p.name,
          description: p.tagline,
          applicationCategory: 'MobileApplication',
          operatingSystem: p.platform ?? 'iOS',
          ...(p.appStoreUrl || p.playStoreUrl
            ? { url: p.appStoreUrl ?? p.playStoreUrl }
            : {}),
          author: { '@id': `${SITE}/#person` },
        },
      })),
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Are you available for remote iOS work?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. I am based in Tashkent, Uzbekistan and work remotely with teams worldwide on iOS projects, both freelance and full-time.',
        },
      },
      {
        '@type': 'Question',
        name: 'What iOS technologies do you specialize in?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Swift, SwiftUI, and UIKit with Clean Architecture, plus Core Bluetooth, networking, and App Store release engineering. I have also shipped cross-platform features with Kotlin Multiplatform.',
        },
      },
      {
        '@type': 'Question',
        name: 'What kinds of apps have you shipped?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Over 20 apps across fintech, healthtech, crypto, logistics, and food & beverage — 15 of them live on the App Store, including payments super-apps, crypto wallets, clinical tools, and fleet-management apps.',
        },
      },
      {
        '@type': 'Question',
        name: 'How can I hire you for an iOS project?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Email sanatillayevbilol@gmail.com or reach out on LinkedIn. I take on freelance and contract iOS engagements as well as full-time remote roles.',
        },
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  )
}
