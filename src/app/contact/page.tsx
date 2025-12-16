import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail01Icon, InstagramIcon, Facebook02Icon } from "hugeicons-react";

export default function ContactPage() {
  return (
    <div className="py-12 md:py-20">
      <Container>
        <Section className="mb-16 text-center">
          <h1 className="font-serif text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl">
            Get in Touch
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Have questions about our products or want to join our community? We'd love to hear from you.
          </p>
        </Section>

        <div className="mx-auto grid max-w-4xl gap-8 sm:grid-cols-2">
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Mail01Icon className="h-6 w-6" />
              </div>
              <CardTitle>Email Us</CardTitle>
            </CardHeader>
            <CardContent>
              <a
                href="mailto:contact@cdu-website.com"
                className="text-lg font-medium text-primary hover:underline"
              >
                contact@cdu-website.com
              </a>
              <p className="mt-2 text-sm text-muted-foreground">
                We typically reply within 24 hours.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <InstagramIcon className="h-6 w-6" />
              </div>
              <CardTitle>Follow Us</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-center gap-6">
                <Link
                  href="#"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary"
                >
                  <InstagramIcon className="h-5 w-5" />
                  <span>Instagram</span>
                </Link>
                <Link
                  href="#"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary"
                >
                  <Facebook02Icon className="h-5 w-5" />
                  <span>Facebook</span>
                </Link>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Stay updated with our latest events and stories.
              </p>
            </CardContent>
          </Card>
        </div>
      </Container>
    </div>
  );
}






