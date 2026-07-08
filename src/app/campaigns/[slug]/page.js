import React from 'react';
import CampaignContent from '@/components/CampaignContent';

const campaignData = {
  "educate-kids": {
    title: "Educate Underprivileged Kids",
    image: "/hero-education.png",
    raised: 45000,
    goal: 100000,
    description: "Every child deserves a fair chance at life, and education is the key. Current educational disparities in rural India are stark. Our project aims to provide high-quality learning resources, digital literacy, and personal mentorship to 500 children this year.",
    impacts: [
      "Digital tablets for learning",
      "Monthly school supplies",
      "Access to safe drinking water in schools",
      "Teacher training programs"
    ],
    transparency: "Our project is audited monthly, and we share detailed reports with all our donors."
  },
  "support-dropouts": {
    title: "Support Dropout Students",
    image: "/campaign-dropout.png",
    raised: 30000,
    goal: 80000,
    description: "Financial instability often forces children out of school to help their families. This campaign identifies such talent and provides them with scholarships and family support to bring them back to the classroom.",
    impacts: [
      "Tuition fee coverage",
      "Uniforms and shoes",
      "Vocational skill sessions",
      "Counseling for parents"
    ],
    transparency: "We track the attendance and progress of every student supported by this fund."
  },
  "books-material": {
    title: "Books & Study Material",
    image: "/campaign-books.png",
    raised: 12000,
    goal: 25000,
    description: "Something as simple as a notebook and a pen can change a child's world. We distribute comprehensive study kits that include textbooks, stationary, and creative learning tools.",
    impacts: [
      "Textbook sets",
      "Creative art supplies",
      "Backpacks",
      "Reference guides"
    ],
    transparency: "Direct distribution overseen by our volunteer network."
  }
};

export function generateStaticParams() {
  return [
    { slug: 'educate-kids' },
    { slug: 'support-dropouts' },
    { slug: 'books-material' },
  ];
}

export default async function Page({ params }) {
  const { slug } = await params;
  const campaign = campaignData[slug];

  if (!campaign) {
    return <div className="container">Campaign not found</div>;
  }

  return <CampaignContent campaign={campaign} />;
}
