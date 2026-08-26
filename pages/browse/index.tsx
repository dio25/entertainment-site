import { GetStaticProps } from 'next'
import Card from '../../components/Card'
import { getAllItems } from '../../lib/content'

export default function Browse({ items }: { items: any[] }){
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Browse</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {items.map(it => (
          <Card key={it.slug} title={it.title} poster={it.poster} slug={it.slug} subtitle={`${it.type} • ${it.year}`} />
        ))}
      </div>
    </div>
  )
}

export const getStaticProps: GetStaticProps = async () => {
  const items = getAllItems()
  return { props: { items } }
}
