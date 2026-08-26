import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const itemsDir = path.join(process.cwd(), 'content', 'items')

export function getAllItems(){
  if (!fs.existsSync(itemsDir)) return []
  const files = fs.readdirSync(itemsDir).filter(f => f.endsWith('.mdx'))
  return files.map(file => {
    const slug = file.replace(/\.mdx?$/, '')
    const source = fs.readFileSync(path.join(itemsDir, file), 'utf8')
    const { data } = matter(source)
    return { slug, ...(data as any) }
  })
}

export function getItemBySlug(slug: string){
  const p = path.join(itemsDir, `${slug}.mdx`)
  if (!fs.existsSync(p)) return null
  const source = fs.readFileSync(p, 'utf8')
  const { data, content } = matter(source)
  return { slug, data: data as any, content }
}
