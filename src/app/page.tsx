import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle, Upload, MessageSquare, BookOpen, Database, FileText, Search, ArrowRight, PencilLine } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const features = [
  {
    icon: <PencilLine className="w-8 h-8 text-primary" />,
    title: "Collaborative Editor",
    description: "Real-time document editing with LaTeX, markdown, and citation support",
    href: "#",
    details: [
        "Real-time collaboration",
        "LaTeX & Markdown support",
        "Integrated citations"
    ]
  },
  {
    icon: <Database className="w-8 h-8 text-primary" />,
    title: "Species Database",
    description: "Comprehensive database of plants, fungi, and trees with detailed information",
    href: "/search",
    details: [
        "Scientific articles",
        "Genetic information",
        "Geographic data"
    ]
  },
  {
    icon: <MessageSquare className="w-8 h-8 text-primary" />,
    title: "Community Forums",
    description: "Connect with researchers and enthusiasts in specialized communities",
    href: "/forums",
    details: [
        "Topic-based communities",
        "Expert moderation",
        "Knowledge sharing"
    ]
  },
  {
    icon: <Upload className="w-8 h-8 text-primary" />,
    title: "Data Contribution",
    description: "Upload and share your field observations with the community",
    href: "/upload",
    details: [
        "Image uploads",
        "GPS integration",
        "Metadata tagging"
    ]
  },
  {
    icon: <BookOpen className="w-8 h-8 text-primary" />,
    title: "Peer Review",
    description: "Community-driven peer review system for scientific articles",
    href: "/review",
    details: [
        "Open peer review",
        "Expert feedback",
        "Quality assurance"
    ]
  },
  {
    icon: <Search className="w-8 h-8 text-primary" />,
    title: "Advanced Search",
    description: "Powerful search engine across all research data and publications",
    href: "/search",
    details: [
        "Full-text search",
        "Filtered results",
        "Smart suggestions"
    ]
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center bg-background text-foreground">
      <section className="w-full py-20 md:py-32 bg-muted">
        <div className="container mx-auto px-4 md:px-6 text-center flex flex-col items-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
            Uniting Researchers and Citizen Scientists
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
            A collaborative platform for sharing and discovering data on plants and fungi. Contribute your findings, engage with the community, and access a world of knowledge.
          </p>
          <div className="mt-8 flex flex-wrap justify-center items-center gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/upload">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-border hover:bg-accent hover:text-accent-foreground">
              <Link href="#features">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>
      
      <section id="features" className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Everything You Need for Scientific Collaboration</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              From real-time document editing to comprehensive species databases, we've built the complete toolkit for modern research.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="flex flex-col text-left hover:shadow-xl transition-shadow duration-300 rounded-xl border">
                <CardHeader className="flex-row items-start gap-4 space-y-0">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    {feature.icon}
                  </div>
                  <div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription className="mt-1">{feature.description}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col flex-grow justify-between pt-4">
                  <ul className="space-y-2 text-muted-foreground">
                    {feature.details.map((detail) => (
                        <li key={detail} className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-primary" />
                            <span>{detail}</span>
                        </li>
                    ))}
                  </ul>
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
