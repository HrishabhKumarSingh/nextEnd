export default async function Ssg() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
  const user = await res.json();

  return <h1>{user.name}</h1>;
}