export default function LoadingUserProfile() {
  return (
    <main className="container mx-auto p-8">
      <div className="h-10 w-3/4 bg-gray-200 rounded-md animate-pulse"></div>
      <div className="h-6 w-1/4 bg-gray-200 rounded-md animate-pulse mt-2"></div>
      <div className="mt-8 space-y-4">
        <div className="h-5 w-1/2 bg-gray-200 rounded-md animate-pulse"></div>
        <div className="h-5 w-1/2 bg-gray-200 rounded-md animate-pulse"></div>
        <div className="h-5 w-1/2 bg-gray-200 rounded-md animate-pulse"></div>
      </div>
    </main>
  );
}
