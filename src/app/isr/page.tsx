export default async function Isr() {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {next : {revalidate: 60 }});
    const product = await res.json();
    return(
        <div>
            {product.slice(0, 5).map((product: {id:number; title:string})=>(
                <p key={product.id}>{product.title}</p>
            ))}
        </div>
    )
}