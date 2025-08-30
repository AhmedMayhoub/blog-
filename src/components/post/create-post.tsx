'use client'

import z from "zod";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTransition } from "react";
import { createPost, updatedPostById } from "@/actions/post-actions";
import { toast } from "sonner";
import { useRouter } from "next/navigation";






const createPostSchema = z.object({
    title: z.string().min(3, 'Title must be 3 character at least long ').max(255, 'Title must be less than 255 character long'),
    description: z.string().min(10, 'Description must be 5 character at least long').max(255, "Description must be less than 255 character long"),
    content: z.string().min(10, 'Content must be 5 character at least long')
})

type PostFormValues = z.infer<typeof createPostSchema>

interface PostFormProps {
    isEdited?: boolean,
    post?: {
        id: number,
        title: string,
        description: string,
        content: string,
        slug : string
    }
}
function PostForm({ isEdited , post } : PostFormProps) {
    
    const router = useRouter()
    const [isPending , startTransition] = useTransition()
    const { register , formState:{errors} , handleSubmit } = useForm<PostFormValues>({
        resolver: zodResolver(createPostSchema),
        defaultValues: isEdited && post ? {
            title: post.title,
            description: post.description,
            content: post.content
        } : {
            title: "",
            description: "",
            content: ""
        }
    })

    const onSubmitForm = async (data: PostFormValues) => {

        startTransition(async() => {
            try {
              
                const formData = new FormData()
                formData.append('title' , data.title)
                formData.append('description' , data.description)
                formData.append('content', data.content)
                let res;
            
                if (isEdited && post) {
                    res = await updatedPostById(post.id , formData)
                } else {
                     res = await createPost(formData)

                }
          

                if (res.success) {
                    toast(isEdited ? 'Post updated successfully' : 'Post created successfully')
                    router.refresh()
                    router.push('/')

                } else {
                    toast(`❌ ${res.message || "Failed to create a post"}`);
                }

            } catch(e) {
                toast(' Failed to create A Post ')

            }
        })
     }

        
    
    return ( 
        <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="title">Tile</Label>
                <Input id="title" placeholder="Enter Your Post" disabled={isPending}  {...register('title')} />
                {
                    errors?.title && <p className="text-sm text-red-700">{errors?.title.message}</p>
                }
            </div>
            <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Enter Your Description" disabled={isPending}  {...register('description')} />
                {
                    errors?.description && <p className="text-sm text-red-700">{errors?.description.message}</p>

                }

            </div>
            <div className="space-y-2 ">
                <Label htmlFor="content">Content</Label>
                <Textarea id="content" placeholder="Enter Your Content" className="min-h-[200px] cursor-pointer resize-none" disabled={isPending}  {...register('content')} />
                {
                    errors?.content && <p className="text-sm text-red-700">{errors?.content.message}</p>

                }
            </div>
            <Button type="submit" disabled={isPending} className="w-full ">
                {
                    isPending ? " Saving Post..." : isEdited ?  'update Post' : 'Create Post'
                }
            </Button>
          
        </form>
     );
}

export default PostForm;