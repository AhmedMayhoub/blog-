import { desc, eq, or } from "drizzle-orm";
import { db } from ".";
import { posts } from "./schema";
import { auth } from "../auth";
import { headers } from "next/headers";

import { revalidatePath } from "next/cache";






export async function getAllPosts() {
    try {

        const allPosts = await db.query.posts.findMany({
            orderBy: [desc(posts.createdAt)],
            with: {
                author: true
            }
        })
        return allPosts

    } catch (e) {
        console.log(e);

        return []

    }
}



export async function getPostBySlug(slugId: string) {
    try {
        const post = await db.query.posts.findFirst({
            where: (posts, { eq, or }) =>
                or(
                    eq(posts.slug, slugId),
                    eq(posts.id, Number.isNaN(Number(slugId)) ? -1 : Number(slugId)) // لو slugId رقم جرب كـ id
                ),
            with: {
                author: true,
            },
        })

        return post
    } catch (e) {
        console.log(e)
        return null
    }
}

