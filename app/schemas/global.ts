export const globalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": [
        "Organization",
        "EducationalOrganization",
        "ProfessionalService",
      ],
      "@id": "https://yastudy.com/#organization",
      name: "Yastudy",
      url: "https://yastudy.com/",
      foundingDate: "2023",
      description:
        "Yastudy is a study abroad consultancy providing admission guidance, visa support, SOP, LOR, IELTS coaching, German language training and MBA counselling.",
      logo: {
        "@type": "ImageObject",
        url: "https://yastudy.com/assets/logos/yastudy_logo.webp",
      },
      sameAs: [
        "https://www.instagram.com/yastudy01/",
        "https://www.linkedin.com/company/yastudy/",
        "https://www.youtube.com/@Yastudy01",
      ],
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      knowsAbout: [
        "Study Abroad Counselling",
        "Student Visa Assistance",
        "SOP Writing",
        "LOR Writing",
        "IELTS Coaching",
        "German Language Training",
        "MBA Admission Guidance",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91 76678 96481",
        contactType: "customer support",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    },

    {
      "@type": "WebSite",
      "@id": "https://yastudy.com/#website",
      url: "https://yastudy.com/",
      name: "Yastudy",
      publisher: {
        "@id": "https://yastudy.com/#organization",
      },
    },

    {
      "@type": "LocalBusiness",
      "@id": "https://yastudy.com/#localbusiness",
      name: "Yastudy",
      parentOrganization: {
        "@id": "https://yastudy.com/#organization",
      },
      url: "https://yastudy.com/",
      telephone: "+91 76678 96481",
      address: {
        "@type": "PostalAddress",
        streetAddress: "D-701C, 7th Floor, Tower-D, Urbtech Trade Centre, Sector 132, Noida, Uttar Pradesh, 201304, India",
        addressLocality: "Noida",
        addressRegion: "Uttar Pradesh",
        postalCode: "201304",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "28.5355",
        longitude: "77.3910",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.8",
        reviewCount: "250",
      },
    },
  ],
};
