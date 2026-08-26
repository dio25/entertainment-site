import Link from 'next/link'

type Props = {
  title: string
  poster?: string
  slug: string
  subtitle?: string
}

export default function Card({ title, poster, slug, subtitle }: Props){
  return (
    <Link href={`/item/${slug}`} className="block w-48">
      <div className="rounded overflow-hidden shadow-lg bg-gray-900">
        <div className="h-64 bg-gray-800 flex items-center justify-center">
          {poster ? <img src={poster} alt={title} className="h-full w-full object-cover"/> : <div className="text-gray-500">No Image</div>}
        </div>
        <div className="p-3">
          <h3 className="font-semibold">{title}</h3>
          {subtitle && <p className="text-sm text-gray-400">{subtitle}</p>}
        </div>
      </div>
    </Link>
  )
}
