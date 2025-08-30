import Container from "@/components/layout/Container";
import PostForm from "@/components/post/create-post";
import { auth } from "@/lib/auth";
import { getPostBySlug } from "@/lib/db/queries";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";




async function EditPostPage({ params }: { params: Promise<{ slug: string }> }) {
  
   const { slug } = await params
   const post = await getPostBySlug(slug)
  const session = await auth.api.getSession({
    headers : await headers()
  })

  if (!session || !session?.user) {
    
    redirect('/')
  }

  
 

  if (!post) {
    notFound()
  }

  if (post.authorId !== session.user.id) {
    
    redirect('/')
  }
    return ( 
        <Container>
        <h1 className="text-2xl font-semibold my-6">Edit Post</h1>
        
        <PostForm
          isEdited={true}
          post={
            {
              id: post.id,
              title: post.title,
              description: post.description,
              content: post.content,
              slug: post.slug
            }
          }        
        />
        </Container>
     );
}

export default EditPostPage;