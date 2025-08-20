
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Users, MessageSquare, Search, PlusCircle } from "lucide-react";
import Link from "next/link";

const communities = [
  { id: "1", name: "Mushroom Identification", description: "A community for helping each other identify different species of mushrooms.", members: 1200, posts: 450 },
  { id: "2", name: "Mycorrhizal Networks", description: "Discussing the symbiotic relationship between fungi and plants.", members: 850, posts: 210 },
  { id: "3", name: "Rare Plant Conservation", description: "Focused on the preservation and study of endangered plant species.", members: 600, posts: 150 },
  { id: "4", name: "Bio-Luminescent Fungi", description: "Sharing findings and photos of glowing fungi from around the world.", members: 450, posts: 95 },
  { id: "5", name: "Plant Photography", description: "Tips, tricks, and showcases for capturing the beauty of plants.", members: 2500, posts: 1200 },
  { id: "6", name: "Genetic Sequencing", description: "For the technically-minded, discussing DNA and genetic markers.", members: 300, posts: 80 },
];

export default function ForumsPage() {
  return (
    <div className="container mx-auto py-10 px-4 md:px-6">
      <div className="space-y-4 mb-8">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Find Your Community</h1>
        <p className="text-lg text-muted-foreground">
          Join communities to discuss specific topics, share your knowledge, and connect with others.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-grow flex items-center relative">
          <Search className="h-5 w-5 absolute left-3 text-muted-foreground" />
          <Input type="search" placeholder="Search for communities..." className="pl-10 w-full" />
        </div>
        <Button className="w-full md:w-auto">
          <PlusCircle className="mr-2 h-5 w-5" />
          Create Community
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {communities.map((community) => (
          <Card key={community.id} className="flex flex-col hover:shadow-lg transition-shadow">
             <CardHeader>
                <CardTitle>{community.name}</CardTitle>
                <CardDescription>{community.description}</CardDescription>
             </CardHeader>
             <CardContent className="flex-grow flex flex-col justify-end">
                <div className="flex justify-between items-center text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        <span>{community.members.toLocaleString()} members</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <MessageSquare className="h-4 w-4" />
                        <span>{community.posts.toLocaleString()} posts</span>
                    </div>
                </div>
                <Button asChild className="w-full mt-auto">
                    <Link href={`/forums/community/${community.id}`}>View Community</Link>
                </Button>
             </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
