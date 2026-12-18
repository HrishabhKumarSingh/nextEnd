export const dynamic = 'force-dynamic';

export default async function Ssr() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await res.json();
    return (
        <div>
            {users.map((user: {id: number; name: string}) => (
                <p key={user.id}>{user.name}</p>
            ))}
        </div>
    )
}