import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, MessageSquare, Search, Upload, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    icon: <Search className="w-8 h-8 text-primary" />,
    title: "Species Data Search",
    description: "Access a vast database of scientific articles, genetic info, and habitat data.",
    href: "/search"
  },
  {
    icon: <Upload className="w-8 h-8 text-primary" />,
    title: "Upload & Share",
    description: "Contribute your own findings, including images, descriptions, and coordinates.",
    href: "/upload"
  },
  {
    icon: <MessageSquare className="w-8 h-8 text-primary" />,
    title: "Community Forums",
    description: "Engage in discussions with fellow researchers and citizen scientists.",
    href: "/forums"
  },
  {
    icon: <FileText className="w-8 h-8 text-primary" />,
    title: "Article Review",
    description: "Submit research papers for a transparent, community-driven peer review process.",
    href: "/review"
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <section className="w-full py-20 md:py-32 bg-cover bg-center relative" style={{ backgroundImage: "url('https://placehold.co/1600x900.png')" }} data-ai-hint="forest microscope">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container mx-auto px-4 md:px-6 text-center text-white relative z-10 flex flex-col items-center">
          <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-none">For Researchers & Citizen Scientists</Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Collaborative Science<br />Reimagined
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-primary-foreground/90">
            Unite researchers and citizen scientists on one platform. Share discoveries, collaborate on papers, and build the future of botanical and mycological research.
          </p>
          <div className="mt-8 flex flex-wrap justify-center items-center gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/upload">
                Start Collaborating
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-black">
              <Link href="#">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>
      
      <section id="features" className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight">Platform Features</h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Empowering discovery through open collaboration.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title} className="flex flex-col text-center items-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  {feature.icon}
                  <CardTitle className="mt-4">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col flex-grow justify-between">
                  <p className="text-muted-foreground">{feature.description}</p>
                   <Button asChild variant="link" className="mt-4">
                      <Link href={feature.href}>Learn More</Link>
                   </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Image 
              src="https://placehold.co/600x400.png"
              alt="AI keyword suggestion"
              width={600}
              height={400}
              className="rounded-lg shadow-xl"
              data-ai-hint="data analysis"
            />
          </div>
          <div>
             <h2 className="text-3xl font-bold tracking-tight">AI-Powered Tagging</h2>
             <p className="mt-4 text-lg text-muted-foreground">
              Our intelligent system analyzes your uploads—images, descriptions, and data—to suggest relevant keywords. This enhances discoverability and ensures your contributions are accurately categorized and easily found by the community.
             </p>
             <Button asChild size="lg" className="mt-6">
                <Link href="/upload">Try It Now</Link>
             </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
