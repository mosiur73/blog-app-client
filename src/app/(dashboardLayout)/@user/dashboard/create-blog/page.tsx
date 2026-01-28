import { CreateBlogFormClient } from "@/components/modules/user/createBlog/CreateBlogFormClient";
import CreateBlogFormServer from "@/components/modules/user/createBlog/CreateBlogFormServer";


export default async function CreateBlogPage(){
   
    return(
        <div  className="">
           <CreateBlogFormClient></CreateBlogFormClient>
           {/* <CreateBlogFormServer></CreateBlogFormServer> */}
           
        </div>
    )
}