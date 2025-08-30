import { PostContentProps } from '@/lib/db/types'
import React from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card'
import { formatData } from '@/lib/utils'
import Link from 'next/link'
import { Pencil } from 'lucide-react'
import { Button } from '../ui/button'
import DeletePostButton from './DeletePostButton'

const PostContent = ({post , isAuthor} : PostContentProps) => {
  return (
      <Card>
          <CardHeader>
              <CardTitle className='text-3xl capitalize'>
                  {post.title}
              </CardTitle>
              <CardDescription>
                  By {post.author.name} - {formatData(post.createdAt)}
              </CardDescription>
          </CardHeader>
          <CardContent>
              <p className='text-lg font-medium text-muted-foreground mb-6'>{post.description}</p>
              <p className='text-3xl font-bold text-black'>{post.content}</p>
          </CardContent>
          {
              isAuthor && (
                  <CardFooter>
                      <div className='flex gap-6'>
                          <Button asChild variant={'outline'} size='sm'>
                                <Link href={`/post/edit/${post.slug}`}>
                              <Pencil className='h-4 w-4 mr-2' />
                              Edit
                    
                      </Link>  
                          </Button>
                          <DeletePostButton postId={post.id} />
                      </div>
                     
                  </CardFooter>
              )
          }
  </Card>
  )
}

export default PostContent
