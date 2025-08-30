import { PostsTypeProps } from '@/lib/db/types'
import React from 'react'
import PostCard from './PostCard'

const PostList = ({posts} : PostsTypeProps) => {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 '>
          {
              posts.map((post) => (
                 <PostCard key={post.slug} post={post}/> 
              ))
          }
    </div>
  )
}

export default PostList
