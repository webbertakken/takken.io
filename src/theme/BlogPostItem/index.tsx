import { useBlogPost } from '@docusaurus/plugin-content-blog/client'
import type { WrapperProps } from '@docusaurus/types'
import CommentsSection from '@site/src/components/common/CommentsSection'
import { useReadToEnd } from '@site/src/domain/visits/useReadToEnd'
import { Visits } from '@site/src/domain/visits/Visits'
import { postOf } from '@site/src/domain/visits/vocabulary'
import BlogPostItem from '@theme-original/BlogPostItem'
import type BlogPostItemType from '@theme/BlogPostItem'
import React from 'react'

type Props = WrapperProps<typeof BlogPostItemType>

export default function BlogPostItemWrapper(props: Props): React.JSX.Element {
  const { isBlogPostPage, metadata } = useBlogPost()
  const end = useReadToEnd(() => {
    const post = postOf(metadata.permalink)
    if (isBlogPostPage && post) Visits.event('post', 'read', post)
  })

  return (
    <>
      <BlogPostItem {...props} />
      <div ref={end} />
      {isBlogPostPage && (
        <CommentsSection category="Blog comments" categoryId="DIC_kwDOFNg3cs4CX7Xk" />
      )}
    </>
  )
}
