 'use client'

import { DeletePostButtonProps } from "@/lib/db/types"
import { Button } from "../ui/button"
import { Trash2 } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { deletePost } from "@/actions/post-actions"

const DeletePostButton = ({postId}: DeletePostButtonProps)  => {
  
  const [isDeleting, setIsDeleting] = useState(false)
  const router = useRouter()
  
  const handleDeleting = async () => {
    setIsDeleting (true)
    try {
      const res = await deletePost(postId)

      if (res.success) {
        toast(res.message)
        router.push('/')
        router.refresh()
      } else {
        toast(res.message)
      }
    } catch (e) {
      console.log(e)
    } finally {
      setIsDeleting(false)

    }
  }
 

  return (
    <div>
          <Button disabled={isDeleting} onClick={handleDeleting} variant='destructive' size='sm' className="cursor-pointer">
             <Trash2 className="h-4 w-4 mr-2"/> Delete 
         </Button>
    </div>
  )
}

export default DeletePostButton
