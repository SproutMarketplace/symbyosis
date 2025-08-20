import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search as SearchIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

const searchData = [
  { species: "Amanita muscaria", type: "Fungus", source: "Genetic Sequence", date: "2023-10-26" },
  { species: "Quercus robur", type: "Plant", source: "Habitat Study", date: "2023-10-25" },
  { species: "Mycena adscendens", type: "Fungus", source: "Field Image", date: "2023-10-24" },
  { species: "Ginkgo biloba", type: "Plant", source: "Scientific Article", date: "2023-10-22" },
  { species: "Cordyceps militaris", type: "Fungus", source: "Lab Culture", date: "2023-10-20" },
];

export default function SearchPage() {
  return (
    <div className="container mx-auto py-10 px-4 md:px-6">
      <div className="space-y-4 mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Search Species Data</h1>
        <p className="text-muted-foreground">
          Explore our extensive database of plants and fungi.
        </p>
      </div>

      <div className="flex w-full max-w-2xl items-center space-x-2 mb-8">
        <Input type="search" placeholder="Search by species, gene, or location..." className="flex-grow"/>
        <Button type="submit">
          <SearchIcon className="h-4 w-4 mr-2" />
          Search
        </Button>
      </div>
      
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Species</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Source</TableHead>
              <TableHead>Date Added</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {searchData.map((item) => (
              <TableRow key={item.species}>
                <TableCell className="font-medium">{item.species}</TableCell>
                <TableCell>{item.type}</TableCell>
                <TableCell>{item.source}</TableCell>
                <TableCell>{item.date}</TableCell>
                <TableCell className="text-right">
                  <Button variant="outline" size="sm">View</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
