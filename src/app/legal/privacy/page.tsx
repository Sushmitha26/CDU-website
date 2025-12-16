import { Container } from "@/components/layout/container";

export default function PrivacyPage() {
  return (
    <div className="py-12 md:py-20">
      <Container className="prose prose-neutral max-w-3xl">
        <h1>Privacy Policy</h1>
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        <p>
          This Privacy Policy describes Our policies and procedures on the collection,
          use and disclosure of Your information when You use the Service and tells
          You about Your privacy rights and how the law protects You.
        </p>
        <h2>Collecting and Using Your Personal Data</h2>
        <p>[Placeholder text for privacy policy details...]</p>
      </Container>
    </div>
  );
}






