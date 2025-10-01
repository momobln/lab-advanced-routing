// app/users/page.tsx
import Link from "next/link";

interface User {
  id: number;
  name: string;
  username: string;
}

export default async function UsersPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users: User[] = await res.json();

  return (
    <main className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">Users</h1>
      <ul className="space-y-4">
        {users.map((user) => (
          <Link href={`/users/${user.id}`} key={user.id}>
            <li className="p-4 border rounded-lg shadow-sm hover:bg-gray-50 cursor-pointer">
              <h2 className="text-xl font-semibold">{user.name}</h2>
              <p className="text-gray-600">@{user.username}</p>
            </li>
          </Link>
        ))}
      </ul>
    </main>
  );
}
