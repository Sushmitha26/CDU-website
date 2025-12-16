import { Container } from "@/components/layout/container";

export default function TermsPage() {
  return (
    <div className="py-12 md:py-20">
      <Container className="prose prose-neutral max-w-3xl">
        <h1>Terms of Use</h1>
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        <p>
          Please read these terms and conditions carefully before using Our Service.
        </p>
        <h2>Interpretation and Definitions</h2>
        <p>[Placeholder text for terms of use details...]</p>
      </Container>
    </div>
  );
}






