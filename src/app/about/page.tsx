"use client";

import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { InPageNav } from "@/components/ui/in-page-nav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FavouriteIcon, Globe02Icon, UserMultipleIcon, Calendar01Icon } from "hugeicons-react";

const SECTIONS = [
  { id: "values", label: "Our Values" },
  { id: "mission", label: "Mission Statement" },
  { id: "why", label: "Our Why" },
  { id: "impact", label: "Impact" },
  { id: "photos", label: "Photos" },
  { id: "events", label: "Featured Events" },
];

export default function AboutPage() {
  return (
    <div className="relative py-12 md:py-20">
      <Container className="flex flex-col gap-12 lg:flex-row lg:gap-20">
        {/* Sidebar Navigation */}
        <aside className="hidden lg:block">
          <InPageNav sections={SECTIONS} />
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 space-y-20 md:space-y-32">
          
          {/* Our Values */}
          <section id="values" className="scroll-mt-24">
            <h2 className="mb-8 font-serif text-3xl font-medium md:text-4xl">Our Values</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              <Card>
                <CardHeader>
                  <FavouriteIcon className="mb-2 h-8 w-8 text-primary" />
                  <CardTitle>Integrity First</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  We believe in honesty and transparency in everything we do. From the products we recommend to the advice we give, our word is our bond.
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <UserMultipleIcon className="mb-2 h-8 w-8 text-primary" />
                  <CardTitle>Community Focused</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  Success is better when shared. We are dedicated to building a supportive network that lifts everyone up and encourages growth.
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <Globe02Icon className="mb-2 h-8 w-8 text-primary" />
                  <CardTitle>Sustainable Living</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  Caring for our planet is as important as caring for ourselves. We champion eco-friendly practices and sustainable product choices.
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Mission Statement */}
          <section id="mission" className="scroll-mt-24">
            <div className="rounded-2xl bg-secondary/10 p-8 md:p-12">
              <h2 className="mb-6 text-sm font-semibold uppercase tracking-widest text-muted-foreground">Mission Statement</h2>
              <p className="font-serif text-2xl leading-relaxed md:text-3xl lg:text-4xl">
                "To empower individuals to live healthier, more fulfilling lives by connecting them with premium, science-backed wellness solutions and a community that inspires personal growth."
              </p>
            </div>
          </section>

          {/* Our Why */}
          <section id="why" className="scroll-mt-24">
            <h2 className="mb-6 font-serif text-3xl font-medium md:text-4xl">Our Why</h2>
            <div className="prose prose-neutral max-w-none text-lg text-muted-foreground">
              <p>
                We started this journey because we saw a gap in the wellness industry. Too often, people are overwhelmed by choices and underwhelmed by results. We wanted to change that narrative.
              </p>
              <p className="mt-4">
                Our team came together with a shared passion: to simplify health and beauty without compromising on quality. We believe that everyone deserves access to products that are not only effective but also safe and traceable.
              </p>
              <p className="mt-4">
                Driven by a desire to make a real difference, we partner with brands that align with our high standards. It's not just about business; it's about building a legacy of health and well-being for generations to come.
              </p>
            </div>
          </section>

          {/* Impact */}
          <section id="impact" className="scroll-mt-24">
            <h2 className="mb-8 font-serif text-3xl font-medium md:text-4xl">Impact</h2>
            <div className="grid gap-8 sm:grid-cols-3 text-center">
               <div>
                 <div className="text-4xl font-bold text-primary">500+</div>
                 <div className="mt-2 text-sm text-muted-foreground">Community Members</div>
               </div>
               <div>
                 <div className="text-4xl font-bold text-primary">50+</div>
                 <div className="mt-2 text-sm text-muted-foreground">Wellness Workshops</div>
               </div>
               <div>
                 <div className="text-4xl font-bold text-primary">10k+</div>
                 <div className="mt-2 text-sm text-muted-foreground">Products Delivered</div>
               </div>
            </div>
            <p className="mt-8 text-center text-lg text-muted-foreground">
              Every day, we witness the positive changes in our community—from improved skin confidence to achieved fitness goals. Our impact is measured in the smiles and success stories of the people we serve.
            </p>
          </section>

          {/* Photos */}
          <section id="photos" className="scroll-mt-24">
            <h2 className="mb-8 font-serif text-3xl font-medium md:text-4xl">Photos</h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="aspect-square w-full overflow-hidden rounded-lg bg-muted">
                   <div className="flex h-full items-center justify-center text-muted-foreground">
                     Coming Soon
                   </div>
                </div>
              ))}
            </div>
          </section>

          {/* Featured Events */}
          <section id="events" className="scroll-mt-24">
            <h2 className="mb-8 font-serif text-3xl font-medium md:text-4xl">Featured Events</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <div className="aspect-video w-full bg-muted/50" />
                <CardHeader>
                  <div className="mb-2 flex items-center gap-2 text-xs font-medium text-primary">
                    <Calendar01Icon className="h-4 w-4" />
                    <span>Fall 2024</span>
                  </div>
                  <CardTitle>UFC Fitness Collaboration</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  Partnered with UFC Gym to provide post-workout recovery nutrition samples (XS Energy) and wellness consultations for members.
                </CardContent>
              </Card>
              <Card>
                <div className="aspect-video w-full bg-muted/50" />
                <CardHeader>
                  <div className="mb-2 flex items-center gap-2 text-xs font-medium text-primary">
                    <Calendar01Icon className="h-4 w-4" />
                    <span>Summer 2024</span>
                  </div>
                  <CardTitle>StretchLabs Tabling</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  Hosted an educational booth at StretchLabs, focusing on the importance of joint health and offering samples of Nutrilite supplements.
                </CardContent>
              </Card>
            </div>
          </section>

        </div>
      </Container>
    </div>
  );
}

