export default async function BlogDetail({id}:{id:string}){
    const req = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
    const blog = await req.json()

    return(
        <div>
            <p>Detalles del blog</p>
            <p>{blog.title}</p>
            <p>{blog.id}</p>
            <p>{blog.body}</p>
        </div>
    )
}