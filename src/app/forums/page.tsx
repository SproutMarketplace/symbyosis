import { Button } from "@/components/ui/button";
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquarePlus, User, Clock, MessageCircle } from "lucide-react";
import Link from "next/link";

const forumTopics = [
  { title: "Identification help for a strange mushroom", author: "FungiFinder", replies: 12, lastActivity: "2 hours ago" },
  { title: "Discussion: The role of mycorrhizal networks in forest health", author: "EcoResearcher", replies: 45, lastActivity: "1 day ago" },
  { title: "New genetic sequencing technique for rare plants", author: "GeneWizard", replies: 8, lastActivity: "3 days ago" },
  { title: "Best practices for photographing plants in low light", author: "PhotoBio", replies: 23, lastActivity: "5 days ago" },
];

export default function ForumsPage() {
  return (
    <div className="container mx-auto py-10 px-4 md:px-6">
      <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Community Forums</h1>
          <p className="text-muted-foreground">
            Discuss, ask questions, and collaborate with the community.
          </p>
        </div>
        <Button>
          <MessageSquarePlus className="h-4 w-4 mr-2" />
          Start Discussion
        </Button>
      </div>

      <div className="space-y-6">
        {forumTopics.map((topic) => (
          <Card key={topic.title} className="hover:shadow-md transition-shadow">
             <Link href="#" className="block hover:bg-card/80 rounded-lg">
              <CardHeader>
                <CardTitle className="text-xl">{topic.title}</CardTitle>
              </CardHeader>
              <CardFooter className="flex justify-between text-sm text-muted-foreground flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    <span>{topic.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="h-4 w-4" />
                    <span>{topic.replies} replies</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{topic.lastActivity}</span>
                </div>
              </CardFooter>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
