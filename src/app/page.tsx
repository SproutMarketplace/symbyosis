import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle, Upload, MessageSquare, BookOpen, Database, PencilLine, Users, FileText, Beaker } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const features = [
  {
    icon: <PencilLine className="w-6 h-6 text-primary" />,
    title: "Collaborative Editor",
    description: "Real-time document editing with LaTeX, markdown, and citation support.",
    details: [
        "Real-time collaboration",
        "LaTeX & Markdown support",
        "Integrated citations"
    ]
  },
  {
    icon: <Database className="w-6 h-6 text-primary" />,
    title: "Species Database",
    description: "Comprehensive database of plants, fungi, and trees with detailed information.",
    href: "/search",
    details: [
        "Scientific articles",
        "Genetic information",
        "Geographic data"
    ]
  },
  {
    icon: <MessageSquare className="w-6 h-6 text-primary" />,
    title: "Community Forums",
    description: "Connect with researchers and enthusiasts in specialized communities.",
    href: "/forums",
    details: [
        "Topic-based communities",
        "Expert moderation",
        "Knowledge sharing"
    ]
  },
  {
    icon: <Upload className="w-6 h-6 text-primary" />,
    title: "Data Contribution",
    description: "Upload and share your field observations with the community.",
    href: "/upload",
    details: [
        "Image uploads",
        "GPS integration",
        "Metadata tagging"
    ]
  },
  {
    icon: <BookOpen className="w-6 h-6 text-primary" />,
    title: "Peer Review",
    description: "Community-driven peer review system for scientific articles.",
    href: "/review",
    details: [
        "Open peer review",
        "Expert feedback",
        "Quality assurance"
    ]
  },
  {
    icon: <Database className="w-6 h-6 text-primary" />,
    title: "Advanced Search",
    description: "Powerful search engine across all research data and publications.",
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
      <section className="w-full py-20 md:py-32 relative text-white">
        <Image
          src="/landing.jpeg"
          alt="Hero background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="container mx-auto px-4 md:px-6 text-center flex flex-col items-center relative">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            A New Era of Scientific Collaboration
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-white/80">
            Connect with a global community of researchers and citizen scientists on Symbiosis, the open platform for groundbreaking discoveries in botany and mycology.
          </p>
          <div className="mt-8 flex flex-wrap justify-center items-center gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/upload">
                Join Waitlist
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/20 hover:text-white">
              <Link href="#features">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>
      
      <section id="features" className="w-full py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Everything You Need for Scientific Collaboration</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              From real-time document editing to comprehensive species databases, we've built the complete toolkit for modern research.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="flex flex-col text-left hover:shadow-xl transition-shadow duration-300 rounded-xl border bg-card">
                <CardHeader className="flex flex-col items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col flex-grow justify-between pt-0">
                  <p className="text-muted-foreground mb-4">{feature.description}</p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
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

      <section className="w-full py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-6 text-center flex flex-col items-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Ready to Transform Your Research?</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-primary-foreground/80">
                Join thousands of researchers and citizen scientists already collaborating on groundbreaking discoveries.
            </p>
            <div className="mt-8 flex flex-wrap justify-center items-center gap-x-8 gap-y-4 text-lg">
                <div className="flex items-center gap-2">
                    <Users className="h-6 w-6" />
                    <span>5,000+ Members</span>
                </div>
                <div className="flex items-center gap-2">
                    <FileText className="h-6 w-6" />
                    <span>1,200+ Papers</span>
                </div>
                <div className="flex items-center gap-2">
                    <Beaker className="h-6 w-6" />
                    <span>50,000+ Species</span>
                </div>
            </div>
            <div className="mt-8">
                <Button size="lg" variant="secondary" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                    Important: Backend features require Firebase connection
                </Button>
            </div>
        </div>
      </section>
    </div>
  );
}
