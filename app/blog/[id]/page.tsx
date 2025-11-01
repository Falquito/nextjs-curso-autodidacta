import BlogDetail from "@/components/Blog/BlogDetail";
import { Metadata, ResolvingMetadata } from "next";
import { Suspense } from "react";

export async function generateMetadata(
  { params, searchParams },
  parent: ResolvingMetadata
): Promise<Metadata> {
  // read route params
  const { id } = await params
 
  // fetch data
  const blog = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`).then((res) => res.json())
 
  // optionally access and extend (rather than replace) parent metadata
//   const previousImages = (await parent).openGraph?.images || []
 
  return {
    title: blog.title,
    // openGraph: {
    //   images: ['/some-specific-page-image.jpg', ...previousImages],
    // },
  }
}

export default async function BlogDetailPage({ params }: { params: Promise<{ id:string}>}){
      const { id } = await params;

    return (
        <Suspense fallback={<p>Cargando blog...</p>}>
            <BlogDetail id={id} ></BlogDetail>
        </Suspense>
    )
}