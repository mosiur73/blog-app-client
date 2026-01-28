
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { BlogPost } from "@/types";


export default async function HistoryTable({ posts }: { posts: BlogPost[] }){
     console.log(posts);
    return(
        <div  className="border rounded-md">
          <Table>
  
  <TableHeader>
    <TableRow>
      <TableHead >Title</TableHead>
      <TableHead>tags</TableHead>
      <TableHead>View</TableHead>
      <TableHead className="text-right">Comments</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {
        posts.map((item) =>(
        <TableRow key={item.id}>
            <TableCell >{item.title}</TableCell>
            <TableCell>{item.tags}</TableCell>
            <TableCell>{item.views}</TableCell>
            <TableCell >{item.isFeatured}</TableCell>
        </TableRow>
        ))}
  </TableBody>
</Table>
        </div>
    )}