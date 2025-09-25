const React = require("react");

function Post({ post }) {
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
        <a href="/" className="text-blue-500 hover:underline mt-4 inline-block">
          ← Back to Home
        </a>
      </div>
    </div>
  );
}

exports.default = Post;
