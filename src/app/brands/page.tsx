import Link from "next/link";
import { ArrowRight01Icon } from "hugeicons-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { BrandCard } from "@/components/sections/brand-card";
import { brands } from "@/data/brands";

export default function BrandsPage() {
  return (
    <div className="py-12 md:py-20">
      <Container>
        <Section className="mb-16 text-center">
          <h1 className="font-serif text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl">
            Partnered Brands
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            We collaborate with global leaders in health, beauty, and home care to bring you products that are safe, effective, and sustainable.
          </p>
        </Section>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {brands.map((brand, index) => (
            <BrandCard key={brand.id} brand={brand} index={index} />
          ))}
        </div>
      </Container>
    </div>
  );
}






