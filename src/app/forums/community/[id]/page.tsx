
import { Button } from "@/components/ui/button";
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, MessageSquarePlus, User, Clock, MessageCircle } from "lucide-react";
import Link from "next/link";

const communityDetails = {
  id: "1",
  name: "Mushroom Identification",
  description: "A community for helping each other identify different species of mushrooms.",
};

const forumTopics = [
  { id: "1", title: "ID help for a strange mushroom found in my backyard", author: "FungiFinder", replies: 12, lastActivity: "2 hours ago" },
  { id: "2", title: "Is this a Destroying Angel? Please help!", author: "NewbieForager", replies: 45, lastActivity: "1 day ago" },
  { id: "3", title: "A beautiful cluster of Chanterelles I found today", author: "GoldenCap", replies: 8, lastActivity: "3 days ago" },
  { id: "4", title: "What are the key features to distinguish between Agaricus species?", author: "MycoNerd", replies: 23, lastActivity: "5 days ago" },
];

export default function CommunityPage({ params }: { params: { id: string } }) {
  return (
    <div className="container mx-auto py-10 px-4 md:px-6">
      <div className="mb-8">
        <Button asChild variant="ghost" className="mb-4">
            <Link href="/forums">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to all communities
            </Link>
        </Button>
        <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">{communityDetails.name}</h1>
            <p className="text-muted-foreground max-w-2xl">
                {communityDetails.description}
            </p>
        </div>
      </div>

      <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
        <h2 className="text-2xl font-semibold">Discussions</h2>
        <Button>
          <MessageSquarePlus className="h-4 w-4 mr-2" />
          Start New Discussion
        </Button>
      </div>

      <div className="space-y-6">
        {forumTopics.map((topic) => (
          <Card key={topic.id} className="hover:shadow-md transition-shadow">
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
