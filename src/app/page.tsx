import Script from "next/script";
import { PortfolioPage } from "@/components/portfolio-page";

const schema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Prashant Sawle",
  jobTitle: "Frontend Engineer / MERN Developer",
  url: "https://prashantsawle.dev",
  sameAs: ["https://linkedin.com/in/prashantsawle"],
  email: "mailto:psawle4@gmail.com",
};

export default function Home() {
  return (
    <>
      <Script
        id="person-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PortfolioPage />
    </>
  );
}
