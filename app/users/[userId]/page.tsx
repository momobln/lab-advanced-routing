interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}

type PageProps = {
  params: { userId: string };
};

async function getUser(id: string): Promise<User> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  if (!res.ok) throw new Error("Failed to fetch user data.");
  return res.json();
}

export default async function UserProfilePage({ params }: PageProps) {
  const user = await getUser(params.userId);

  return (
    <main className="container mx-auto p-8">
      <h1 className="text-4xl font-bold">{user.name}</h1>
      <p className="text-xl text-gray-500 mt-1">@{user.username}</p>
      <div className="mt-8 space-y-2">
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Website:</strong> <a href={`http://${user.website}`} className="text-blue-500">{user.website}</a></p>
      </div>
    </main>
  );
}
