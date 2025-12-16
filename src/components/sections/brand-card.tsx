"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight01Icon } from "hugeicons-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Brand } from "@/data/brands";

interface BrandCardProps {
  brand: Brand;
  index: number;
}

export function BrandCard({ brand, index }: BrandCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
    >
      <Card className="overflow-hidden border-none shadow-md transition-shadow hover:shadow-xl">
        <div className="relative aspect-[4/5] w-full bg-muted">
           {/* Placeholder for image until we have real assets */}
           <div className="absolute inset-0 flex items-center justify-center bg-secondary/10 text-muted-foreground">
             <span className="text-lg font-medium">{brand.name} Image</span>
           </div>
           {/* 
           <Image
            src={brand.image}
            alt={brand.name}
            fill
            className="object-cover transition-transform duration-500 hover:scale-105"
          /> 
          */}
        </div>
        <CardContent className="p-6">
          <h3 className="font-serif text-2xl font-medium">{brand.name}</h3>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
            {brand.tagline}
          </p>
          <Button asChild variant="link" className="mt-4 h-auto p-0 text-primary">
            <Link href={`/brands/${brand.slug}`}>
              Explore {brand.name}
              <ArrowRight01Icon className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}






