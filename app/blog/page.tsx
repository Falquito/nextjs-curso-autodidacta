import Link from "next/link"
import { Button } from "primereact/button"

interface Post{
    userId: number,
    id: number,
    title: string,
    body: string
}

// Return a list of `params` to populate the [slug] dynamic segment
export async function generateStaticParams() {
  const posts:Post[] = await fetch('https://jsonplaceholder.typicode.com/posts').then((res) => res.json())
 
  return posts.map((post) => ({
    id: post.id,
  }))
}
 
export default async function BlogPage(){
    const req = await fetch("https://jsonplaceholder.typicode.com/posts")
    const blogs:Post[] = await req.json()

    return(
        <>
            {blogs.map((blog:Post)=>(
                <div key={blog.id}>
                    <p>UserIdBLog: {blog.userId}</p>
                    <p>Blog Id: {blog.id}</p>
                    <p>Blog Title: {blog.title}</p>
                    <p>Blog Body: {blog.body}</p>
                    <Link href={`/blog/${blog.id}`}>
                        <Button> Ver Detalle</Button>
                    </Link>
                </div>
            ))}
        </>
    )
}