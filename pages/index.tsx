import { GetStaticProps } from 'next'
import Card from '../components/Card'
import { getAllItems } from '../lib/content'

export default function Home({ items }: { items: any[] }){
  const featured = items.slice(0,6)
  return (
    <div>
      <section className="mb-10">
        <div className="rounded bg-gradient-to-r from-gray-900 to-gray-800 p-8 flex items-center gap-6">
          <div>
            <h1 className="text-4xl font-bold">Welcome to DioPlay</h1>
            <p className="text-gray-300 mt-2">A playful catalog of movies, music and games — free to browse. Support us via donations and enjoy ads to keep it free.</p>
            <div className="mt-4">
              <a href="/browse" className="inline-block bg-dio_red text-white px-4 py-2 rounded">Start Browsing</a>
            </div>
          </div>
          <div className="ml-auto grid grid-cols-3 gap-2">
            {featured.map(it => (
              <img key={it.slug} src={it.poster} alt={it.title} className="w-28 h-40 object-cover rounded"/>
            ))}
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Featured</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {featured.map(it => (
            <Card key={it.slug} title={it.title} poster={it.poster} slug={it.slug} />
          ))}
        </div>
      </section>
    </div>
  )
}

export const getStaticProps: GetStaticProps = async () => {
  const items = getAllItems()
  return { props: { items } }
}
