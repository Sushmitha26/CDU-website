import React from "react";
import { notFound } from "next/navigation";
import { ArrowLeft01Icon, CheckmarkCircle01Icon } from "hugeicons-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { YouTubeEmbed } from "@/components/ui/youtube-embed";
import { brands } from "@/data/brands";

interface BrandPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BrandPage({ params }: BrandPageProps) {
  const slug = (await params).slug;
  const brand = brands.find((b) => b.slug === slug);

  if (!brand) {
    notFound();
  }

  return (
    <div className="py-12 md:py-20">
      <Container>
        <div className="mb-8">
          <Button asChild variant="ghost" className="pl-0 hover:pl-2 hover:bg-transparent">
            <Link href="/brands">
              <ArrowLeft01Icon className="mr-2 h-4 w-4" />
              Back to Brands
            </Link>
          </Button>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Content Side */}
          <div>
             <motion-wrapper-placeholder> 
            <h1 className="font-serif text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl">
              {brand.name}
            </h1>
            <p className="mt-4 text-xl text-primary font-medium">{brand.tagline}</p>
            <div className="mt-8 prose prose-neutral max-w-none text-muted-foreground">
              <p className="text-lg leading-relaxed">{brand.fullDescription}</p>
            </div>

            <div className="mt-10">
              <h3 className="font-serif text-2xl font-medium mb-4">Key Benefits</h3>
              <ul className="space-y-3">
                {brand.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <CheckmarkCircle01Icon className="h-6 w-6 shrink-0 text-primary" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
             </motion-wrapper-placeholder>
          </div>

          {/* Visual Side */}
          <div className="space-y-8">
            {/* Placeholder Image Area */}
            <div className="aspect-square w-full overflow-hidden rounded-2xl bg-muted">
               <div className="flex h-full items-center justify-center text-muted-foreground">
                 {brand.name} Hero Image
               </div>
            </div>

            {/* Video Embed (if available) */}
            {brand.video ? (
              <div>
                <h3 className="mb-4 font-serif text-xl font-medium">See it in Action</h3>
                <YouTubeEmbed videoId={brand.video} title={`${brand.name} Video`} />
              </div>
            ) : (
               // Generic placeholder if no specific video
               <div className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">
                 <p>Video content for {brand.name} coming soon.</p>
               </div>
            )}
          </div>
        </div>

        {/* Signature Products Placeholder */}
        <Section className="mt-20 border-t pt-20">
          <h2 className="mb-8 text-center font-serif text-3xl font-medium">Signature Products</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="group relative overflow-hidden rounded-lg border bg-card p-4 transition-shadow hover:shadow-md">
                <div className="aspect-square mb-4 w-full rounded-md bg-muted" />
                <div className="h-4 w-2/3 rounded bg-muted" />
                <div className="mt-2 h-3 w-1/3 rounded bg-muted/50" />
              </div>
            ))}
          </div>
        </Section>
      </Container>
    </div>
  );
}






