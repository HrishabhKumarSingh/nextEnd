export default async function Student() {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    const user = await res.json();
    return(
        <div>
            <h1>Student Management System</h1>
            {user.map((user: {
                id: number;
                name: string; 
                email: string; 
                username: string; 
            }) => (
                <div key={user.id}>
                    <h2>{user.name}</h2>
                    <p>Email: {user.email}</p>
                    <p>Username: {user.username}</p>
                </div>
            ))}
        </div>
    )
}