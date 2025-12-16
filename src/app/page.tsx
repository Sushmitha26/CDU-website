import Link from "next/link";
import { ArrowRight01Icon, CheckmarkCircle01Icon, StarIcon, UserGroupIcon } from "hugeicons-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { BrandCard } from "@/components/sections/brand-card";
import { brands } from "@/data/brands";

export default function Home() {
  const featuredBrands = brands.filter((b) => b.isFeatured);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32 lg:py-40">
        <Container className="relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-serif text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Elevate Your Lifestyle with Premium Brands
            </h1>
            <p className="mt-6 text-lg text-muted-foreground md:text-xl">
              We partner with global leaders in health, beauty, and home care to
              bring you scientifically backed, nature-inspired products.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="h-12 px-8 text-base">
                <Link href="/brands">
                  Explore Our Brands
                  <ArrowRight01Icon className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 px-8 text-base"
              >
                <Link href="/team">Meet the Team</Link>
              </Button>
            </div>
          </div>
        </Container>
        
        {/* Background Gradient Decoration */}
        <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </section>

      {/* Featured Brands Section */}
      <Section className="bg-secondary/5">
        <Container>
          <div className="mb-12 text-center">
            <h2 className="font-serif text-3xl font-medium md:text-4xl">
              Our Key Partners
            </h2>
            <p className="mt-4 text-muted-foreground">
              Discover the brands that define excellence in their categories.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredBrands.map((brand, index) => (
              <BrandCard key={brand.id} brand={brand} index={index} />
            ))}
          </div>
          <div className="mt-12 text-center">
             <Button asChild variant="ghost">
                <Link href="/brands" className="text-muted-foreground hover:text-primary">
                  View All Brands <ArrowRight01Icon className="ml-2 h-4 w-4" />
                </Link>
             </Button>
          </div>
        </Container>
      </Section>

      {/* Core Values / Highlights Strip */}
      <Section>
        <Container>
           <div className="grid gap-8 md:grid-cols-3">
             <div className="flex flex-col items-center text-center">
               <div className="mb-4 rounded-full bg-primary/10 p-3 text-primary">
                 <StarIcon className="h-6 w-6" />
               </div>
               <h3 className="mb-2 text-xl font-medium">Premium Quality</h3>
               <p className="text-sm text-muted-foreground">
                 Partnering only with brands that prioritize traceability, purity, and performance.
               </p>
             </div>
             <div className="flex flex-col items-center text-center">
               <div className="mb-4 rounded-full bg-primary/10 p-3 text-primary">
                 <UserGroupIcon className="h-6 w-6" />
               </div>
               <h3 className="mb-2 text-xl font-medium">Community Driven</h3>
               <p className="text-sm text-muted-foreground">
                 Building a supportive network focused on health, wellness, and personal growth.
               </p>
             </div>
             <div className="flex flex-col items-center text-center">
               <div className="mb-4 rounded-full bg-primary/10 p-3 text-primary">
                 <CheckmarkCircle01Icon className="h-6 w-6" />
               </div>
               <h3 className="mb-2 text-xl font-medium">Proven Results</h3>
               <p className="text-sm text-muted-foreground">
                 Products and strategies backed by science and real-world success stories.
               </p>
             </div>
           </div>
        </Container>
      </Section>
      
      {/* Categories Highlight */}
      <Section className="border-t">
        <Container>
          <div className="flex flex-col items-center justify-center space-y-4 text-center md:flex-row md:space-x-8 md:space-y-0">
            <span className="font-serif text-2xl text-muted-foreground/50 md:text-3xl">Skin</span>
            <span className="hidden text-2xl text-primary/20 md:inline">•</span>
            <span className="font-serif text-2xl text-muted-foreground/50 md:text-3xl">Wellness</span>
            <span className="hidden text-2xl text-primary/20 md:inline">•</span>
            <span className="font-serif text-2xl text-muted-foreground/50 md:text-3xl">Performance</span>
          </div>
        </Container>
      </Section>
    </div>
  );
}
