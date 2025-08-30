import PostContent from "@/components/post/PostContent";
import { auth } from "@/lib/auth";
import { getPostBySlug } from "@/lib/db/queries";
import { headers } from "next/headers";
import { notFound } from "next/navigation";



async function DetailsPostPage({ params }: { params: Promise<{ slug: string }> }) {
    
    const { slug } = await params
    const post = await getPostBySlug(slug);
  

    const session = await auth.api.getSession({
        headers : await headers()
    })

    if (!post) {
        notFound()
    }

    const isAuthorId = session?.user.id === post.authorId
    return ( 
        <main className="py-10">
            <div className="max-w-4xl mx-auto">
                <PostContent post={post} isAuthor={isAuthorId} />
            </div>
        </main>
     );
}

export default DetailsPostPage;