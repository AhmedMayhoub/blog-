import { PostCardProps, PostsTypeProps } from '@/lib/db/types'
import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { formatData } from '@/lib/utils'
import Link from 'next/link'

const PostCard = ({post} : PostCardProps) => {
  return (
      <div className='py-10'>
          <Card>
              <CardHeader className='flex flex-col gap-2'>
                  <Link href={`/post/${post.id}`}>
                      <CardTitle className=' underline text-xl capitalize font-semibold hover:text-red-700'>{post.title}</CardTitle>
                  </Link>
                      <CardDescription className='text-sm text-muted-foreground'>
                          By {post.author.name} - {formatData(post.createdAt)}
                      </CardDescription>
              </CardHeader>
              <CardContent>
                  <p>{post.description }</p>
              </CardContent>
          </Card>
    </div>
  )
}

export default PostCard
