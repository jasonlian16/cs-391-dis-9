import PostsDisplay from "@/components/PostsDisplay";
import getAllPost from "@/lib/getAllPosts";

export default async function Home() {
  const posts = await getAllPost();
  
  return (
    <div className="flex flex-col items-center bg-blue-200 p-4">
      <PostsDisplay inputPosts={posts} />
    </div>
    
  );
}
