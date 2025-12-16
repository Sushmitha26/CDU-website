"use client";

import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { YouTubeEmbed } from "@/components/ui/youtube-embed";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const demos = [
  {
    id: "demo-1",
    title: "Nutrilite Double X vs. Multivitamin X",
    description:
      "See the difference in solubility and nutrient absorption. Double X dissolves completely, showing its bioavailability compared to the synthetic alternative which remains intact.",
    videoId: "dQw4w9WgXcQ", // Placeholder
  },
  {
    id: "demo-2",
    title: "Artistry Vitamin C + HA Treatment",
    description:
      "Watch how fresh Vitamin C brightens the solution instantly, demonstrating its potent antioxidant power against free radicals compared to oxidized serum.",
    videoId: "dQw4w9WgXcQ", // Placeholder
  },
  {
    id: "demo-3",
    title: "Amway Home SA8 Laundry Detergent",
    description:
      "A side-by-side comparison of residue left behind. SA8 rinses completely clean, while competitors leave cloudy residue that can irritate skin.",
    videoId: "dQw4w9WgXcQ", // Placeholder
  },
];

export default function DemoPage() {
  return (
    <div className="py-12 md:py-20">
      <Container>
        <Section className="mb-16 text-center">
          <h1 className="font-serif text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl">
            Product Demos
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Don't just take our word for it. See the proof. We believe in the superior quality of our products, and these demos show exactly why they stand out.
          </p>
        </Section>

        <div className="space-y-12">
          {demos.map((demo) => (
            <Section key={demo.id}>
              <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
                <div className="flex flex-col justify-center">
                  <h2 className="font-serif text-2xl font-medium md:text-3xl">
                    {demo.title}
                  </h2>
                  <p className="mt-4 text-lg text-muted-foreground">
                    {demo.description}
                  </p>
                </div>
                <div>
                  <YouTubeEmbed videoId={demo.videoId} title={demo.title} />
                </div>
              </div>
            </Section>
          ))}
        </div>
      </Container>
    </div>
  );
}






