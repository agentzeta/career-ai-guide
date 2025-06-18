
import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOOptimizerProps {
  title?: string;
  description?: string;
  keywords?: string[];
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  twitterCard?: string;
}

const SEOOptimizer: React.FC<SEOOptimizerProps> = ({
  title = "Your Talent - AI-Powered Career Development Platform",
  description = "Advance your career with AI-powered tools for skill assessment, resume building, interview practice, and job search. Perfect for students, graduates, and professionals seeking growth.",
  keywords = [
    "AI career development",
    "artificial intelligence career tools", 
    "edtech platform",
    "online learning academy",
    "skill assessment AI",
    "resume builder AI",
    "interview practice AI",
    "job search platform",
    "career coaching AI",
    "professional development",
    "graduate career support",
    "college student careers",
    "online courses",
    "tutorials and case studies",
    "learning resources",
    "career agents",
    "AI tutoring",
    "skill gap analysis",
    "personalized learning paths",
    "career advancement tools",
    "professional skills training",
    "job application tracking",
    "career planning AI",
    "workforce development",
    "talent development platform"
  ],
  canonical,
  ogImage = "/og-image.jpg",
  ogType = "website",
  twitterCard = "summary_large_image"
}) => {
  const keywordsString = keywords.join(", ");
  const fullTitle = title.includes("Your Talent") ? title : `${title} | Your Talent`;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywordsString} />
      <meta name="author" content="Your Talent" />
      <meta name="robots" content="index, follow" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      
      {/* Canonical URL */}
      {canonical && <link rel="canonical" href={canonical} />}
      
      {/* Open Graph Tags */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="Your Talent" />
      
      {/* Twitter Card Tags */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      
      {/* Additional SEO Tags */}
      <meta name="theme-color" content="#0ea5e9" />
      <meta name="application-name" content="Your Talent" />
      <meta name="apple-mobile-web-app-title" content="Your Talent" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          "name": "Your Talent",
          "description": description,
          "url": "https://yourtalent.com",
          "logo": "https://yourtalent.com/logo.png",
          "sameAs": [
            "https://twitter.com/yourtalent",
            "https://linkedin.com/company/yourtalent"
          ],
          "offers": {
            "@type": "Course",
            "name": "AI-Powered Career Development",
            "description": "Comprehensive career development platform with AI assistance",
            "provider": {
              "@type": "Organization",
              "name": "Your Talent"
            }
          }
        })}
      </script>
    </Helmet>
  );
};

export default SEOOptimizer;
