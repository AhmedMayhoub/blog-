'use server'
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { posts } from "@/lib/db/schema"
import { slugify } from "@/lib/utils"
import { and, eq, ne } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { headers } from "next/headers"

 


export async function createPost(formData: FormData) {

    try {

        // get current user from session
        const session = await auth.api.getSession({
            headers : await headers()
        })


        //check if session or user already exists
        if (!session || !session?.user) {
            return {
                success: false,
                message : 'You must be Logged in to create a post! please try again'
            }
        }

        // get title , description
        const title = formData.get('title') as string
        const description = formData.get('description') as string
        const content = formData.get('content') as string

        // get slug to in store current data
        const slug = slugify(title)

        // check if title its already have a same another title
        const existingPost = await db.query.posts.findFirst({
            where : eq(posts.slug ,slug)
        })


        if (existingPost) {
            return {
                success: false, 
                message : ' a post has been the same title Already exists! please try with a diff title'
            }
        }
        const [newPost] = await db.insert(posts).values({
            title, content, description, slug ,authorId : session.user.id
        }).returning()


        revalidatePath('/')
        revalidatePath(`/post/${slug}`)
        revalidatePath('/profile')

        return {
            success: true, 
            message: 'Post created successfully', 
            slug
        }
    } catch (e) {
        return {
            success: false,
            message: 'Failed to creating a post',
      
        } 
   }

}

export async function updatedPostById(postId: number, formData: FormData) {
    try {

        const session = await auth.api.getSession({
            // get current headers
            headers: await headers()
        })

        if (!session || !session?.user) {
            return {
                success: false,
                message: 'You must be Logged in to update a post! please try again'
            }
        }


        // get title , description
        const title = formData.get('title') as string
        const description = formData.get('description') as string
        const content = formData.get('content') as string
        // get slug to in store current data
        const slug = slugify(title)

        const existedPost = await db.query.posts.findFirst({
            where: and(eq(posts.slug, slug), ne(posts.id, postId))
        })

        if (existedPost) {
            return {
                success: false,
                message: ' a post has been the same title Already exists'
            }
        }

        const post = await db.query.posts.findFirst({
            where: eq(posts.id, postId)
        })

        if (post?.authorId !== session.user.id) {
            return {
                success: false,
                message: 'You are not authorized to update this post'
            }
        }
     
        
        await db.update(posts).set({
            title, description, content, slug, updatedAt: new Date()
        }).where(eq(posts.id, postId))
        
        revalidatePath('/')
        revalidatePath(`/post/${slug}`)
        revalidatePath('/profile')
        
        return {
            success: true,
            message: 'Post updated successfully',
            slug

        }
    } catch (e) {
            console.log(e)
            return {
                success: false,
                message: 'Failed to update the post! please try again'
            }
        }

}

export async function deletePost(postId: number) {

    try {

        const session = await auth.api.getSession({
            headers: await headers()
        })
        if (!session || !session?.user) {
            return {
                success: false,
                message: 'You must be Logged in to delete a post! please try again'
            }
        }

        const postToDelete = await db.query.posts.findFirst({
            where: eq(posts.id, postId)
        })

        if (!postToDelete) {
            return {
                success: false,
                message: 'Post not found'
            }
        }

        if (postToDelete.authorId !== session.user.id) {

            return {
                success: false,
                message: 'You are not authorized to delete this post'
            }
        }

       await db.delete(posts).where(eq(posts.id, postId))

        revalidatePath('/')
        revalidatePath('/profile')

        return {
            success: true,
            message: 'post deleted successfully'
        }
    }

    catch (e) {
        console.log(e)
        return {
            success: false,
            message: 'Something went wrong! please try again'
        }
    }
}

    

