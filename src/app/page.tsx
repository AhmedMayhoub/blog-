import PostList from "@/components/post/PostList";
import { Button } from "@/components/ui/button";
import { getAllPosts } from "@/lib/db/queries";
import { CreativeCommons } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";


export const metadata: Metadata = {
  title: 'Next js -blog',
  description: 'Next js -blog'
}

export default async function Home() {

  const posts = await getAllPosts()

  return (
    <main className="py-10">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-2xl font-bold capitalize text-gray-700">welcome to the blog page</h1>
        {
          posts.length === 0 ? 
            <div className="text-center py-10">
              <h2 className="text-2xl font-medium">No Posts Yet</h2>
              <Button variant='default' size={'sm'} className="mt-4">
                <Link href={'/post/create'}>
                   Create  The fist Post
                </Link>
              </Button>
            </div> :
        
              <PostList posts={posts}/>
          
        }
      </div>
    </main>
  );
}
