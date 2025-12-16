"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { teamMembers } from "@/data/team";
import { Card } from "@/components/ui/card";

export default function TeamPage() {
  return (
    <div className="py-12 md:py-20">
      <Container>
        <Section className="mb-16 max-w-3xl">
          <h1 className="font-serif text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl">
            Meet the Team
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Our diverse team of specialists is dedicated to helping you achieve your wellness goals. From skincare experts to fitness coaches, we have the knowledge to guide you.
          </p>
        </Section>

        <div className="space-y-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-10%" }}
            >
              <Card className="overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  {/* Photo Side */}
                  <div className="relative aspect-[4/5] w-full bg-muted md:w-1/3 lg:w-1/4">
                    <div className="flex h-full items-center justify-center text-muted-foreground">
                      {member.name} Photo
                    </div>
                  </div>
                  
                  {/* Content Side */}
                  <div className="flex flex-1 flex-col justify-center p-6 md:p-10">
                    <div className="mb-2 text-sm font-medium uppercase tracking-wider text-primary">
                      {member.specialty}
                    </div>
                    <h2 className="font-serif text-3xl font-medium">{member.name}</h2>
                    <h3 className="mt-1 text-lg text-muted-foreground">{member.role}</h3>
                    <p className="mt-6 max-w-2xl text-muted-foreground">
                      {member.description}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
          
           {/* "And More" Card */}
           <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden border-dashed">
                 <div className="flex flex-col items-center justify-center p-12 text-center">
                    <h2 className="font-serif text-2xl font-medium">And More...</h2>
                    <p className="mt-2 text-muted-foreground max-w-md">
                      Our community is growing every day. We have a network of passionate individuals ready to support your journey.
                    </p>
                 </div>
              </Card>
           </motion.div>
        </div>
      </Container>
    </div>
  );
}






