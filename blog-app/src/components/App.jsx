const React = require("react");
const { useState } = require("react");

function App({ initialPosts = [], singlePostId }) {
  const [posts, setPosts] = useState(initialPosts);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [creating, setCreating] = useState(false);

  // Reload posts
  async function fetchPosts() {
    try {
      const res = await fetch("/api/posts", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to fetch posts");
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      console.error("Fetch posts error:", err);
    }
  }

  // Create a new post
  async function createPost(e) {
    e.preventDefault();
    if (!title || !content) return;

    setCreating(true);
    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      if (!res.ok) throw new Error("Failed to create post");

      setTitle("");
      setContent("");
      await fetchPosts(); // reload posts after creation
    } catch (err) {
      console.error(err);
      alert("Failed to create post");
    } finally {
      setCreating(false);
    }
  }

  // Single post view
  if (singlePostId) {
    const post = posts.find((p) => p.id === singlePostId);
    if (!post)
      return (
        <div className="text-center mt-8 text-gray-500 font-medium">
          Post not found
        </div>
      );

    return (
      <div className="min-h-screen bg-gray-100 py-8 px-4">
        <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow">
          <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
          <p className="text-gray-700 whitespace-pre-line">{post.content}</p>
          <a
            href="/"
            className="text-blue-500 hover:underline mt-4 inline-block"
          >
            ← Back to Home
          </a>
        </div>
      </div>
    );
  }

  // Homepage view
  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">
        Position2 SSR Blog
      </h1>

      <form
        onSubmit={createPost}
        className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow mb-8"
      >
        <input
          className="w-full mb-4 p-2 border border-gray-300 rounded"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          className="w-full mb-4 p-2 border border-gray-300 rounded"
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          rows={6}
        />
        <button
          type="submit"
          disabled={creating}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          {creating ? "Creating..." : "Create Post"}
        </button>
      </form>

      <div className="max-w-3xl mx-auto grid gap-6">
        {posts.map((post) => (
          <div
            key={post.id}
            className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition"
          >
            <h2 className="text-2xl font-semibold mb-2">{post.title}</h2>
            <p className="text-gray-600">{post.excerpt}</p>
            <a
              href={`/post/${post.id}`}
              className="text-blue-500 hover:underline mt-3 inline-block"
            >
              Read More →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

exports.default = App;
