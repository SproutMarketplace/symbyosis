import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FileUp } from "lucide-react";
import { Card } from "@/components/ui/card";

const articles = [
  { title: "Cross-Species Gene Transfer in Amazonian Flora", author: "Dr. Elena Vance", status: "In Review", submitted: "2023-10-20" },
  { title: "Fungal Endophytes as a Source of Novel Bioactive Compounds", author: "Dr. Kenji Tanaka", status: "Approved", submitted: "2023-09-15" },
  { title: "The Impact of Climate Change on Alpine Plant Phenology", author: "Dr. Aisha Khan", status: "Needs Revision", submitted: "2023-09-01" },
  { title: "Phylogenetic Analysis of the Boletaceae Family", author: "Dr. Samuel Jones", status: "In Review", submitted: "2023-10-25" },
];

export default function ReviewPage() {
  const getStatusVariant = (status: string) => {
    switch (status) {
      case "Approved": return "default";
      case "In Review": return "secondary";
      case "Needs Revision": return "destructive";
      default: return "outline";
    }
  };

  return (
    <div className="container mx-auto py-10 px-4 md:px-6">
      <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Peer Review Articles</h1>
          <p className="text-muted-foreground">
            Contribute to the scientific community by reviewing submitted papers.
          </p>
        </div>
        <Button>
          <FileUp className="h-4 w-4 mr-2" />
          Submit Article
        </Button>
      </div>
      
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Article Title</TableHead>
              <TableHead>Author</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Submitted On</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {articles.map((article) => (
              <TableRow key={article.title}>
                <TableCell className="font-medium">{article.title}</TableCell>
                <TableCell>{article.author}</TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(article.status) as any}>{article.status}</Badge>
                </TableCell>
                <TableCell>{article.submitted}</TableCell>
                <TableCell className="text-right">
                  <Button variant="outline" size="sm">Review</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
