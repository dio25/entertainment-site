import { GetStaticPaths, GetStaticProps } from 'next'
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote'
import { serialize } from 'next-mdx-remote/serialize'
import rehypeHighlight from 'rehype-highlight'
import { getAllItems, getItemBySlug } from '../../lib/content'

export default function ItemPage({ source, data }: { source: MDXRemoteSerializeResult, data: any }){
  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold mb-2">{data.title}</h1>
      <p className="text-sm text-gray-400 mb-4">{data.type} • {data.year} • {data.genre}</p>
      <div className="mb-6">
        <img src={data.poster} alt={data.title} className="w-full h-96 object-cover rounded" />
      </div>
      <article className="prose prose-invert max-w-none">
        <MDXRemote {...source} />
      </article>

      <div className="mt-8">
        <h3 className="font-semibold">Comments & Ratings (stub)</h3>
        <p className="text-sm text-gray-400">Sign in to rate and comment. (Supabase integration placeholder)</p>
      </div>
    </div>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  const items = getAllItems()
  const paths = items.map((i: any) => ({ params: { slug: i.slug } }))
  return { paths, fallback: false }
}

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const slug = params?.slug as string
  const item = getItemBySlug(slug)
  if (!item) return { notFound: true }
  const mdxSource = await serialize(item.content || '', { mdxOptions: { rehypePlugins: [rehypeHighlight] } })
  return { props: { source: mdxSource, data: item.data } }
}
