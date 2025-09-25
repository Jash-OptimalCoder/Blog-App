const express = require("express");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const path = require("path");
const fs = require("fs");

require("@babel/register")({
  presets: ["@babel/preset-env", "@babel/preset-react"],
  extensions: [".js", ".jsx"],
});

const App = require("./src/components/App").default;
const postsDataPath = path.join(__dirname, "data", "posts.json");

const app = express();
app.use(express.json());
app.use("/dist", express.static(path.join(__dirname, "dist")));
app.use("/static", express.static(path.join(__dirname, "static")));

// --- Data helpers ---
function readPosts() {
  try {
    return JSON.parse(fs.readFileSync(postsDataPath, "utf8"));
  } catch (e) {
    return [];
  }
}

function writePosts(posts) {
  fs.writeFileSync(postsDataPath, JSON.stringify(posts, null, 2), "utf8");
}

// --- Excerpt helper ---
function generateExcerpt(content) {
  if (!content) return "";
  const words = content.split(/\s+/);
  return words.slice(0, 30).join(" ") + (words.length > 30 ? "..." : "");
}

// --- API: Create new post ---
app.post("/api/posts", (req, res) => {
  const { title, content } = req.body || {};
  if (!title || !content)
    return res.status(400).json({ error: "title and content required" });

  const posts = readPosts();
  const newPost = {
    id: posts.length ? posts[posts.length - 1].id + 1 : 1,
    title,
    content,
    excerpt: generateExcerpt(content),
    created_at: new Date().toISOString(),
  };
  posts.push(newPost);
  writePosts(posts);
  res.json(newPost);
});

// --- API: Get all posts ---
app.get("/api/posts", (req, res) => {
  const posts = readPosts();
  res.json(posts);
});

// --- Render homepage ---
app.get("/", (req, res) => {
  const posts = readPosts();
  const appString = ReactDOMServer.renderToString(
    React.createElement(App, { initialPosts: posts })
  );
  const html = renderPage({
    appString,
    preloadedState: { posts },
    title: "Position2 SSR Blog",
  });
  res.send(html);
});

// --- Render single post page ---
app.get("/post/:id", (req, res) => {
  const posts = readPosts();
  const post = posts.find((p) => String(p.id) === String(req.params.id));
  if (!post) return res.status(404).send("Not found");

  const appString = ReactDOMServer.renderToString(
    React.createElement(App, {
      initialPosts: posts,
      singlePostId: Number(req.params.id),
    })
  );

  const html = renderPage({
    appString,
    preloadedState: { posts, currentPostId: Number(req.params.id) },
    title: post.title,
  });
  res.send(html);
});

// --- 404 fallback ---
app.use((req, res) => {
  res.status(404).send(`
    <!doctype html>
    <html>
      <head><title>404 Not Found</title></head>
      <body style="font-family:sans-serif;text-align:center;margin-top:50px;">
        <h1>404 Not Found</h1>
        <p>Lost in the vast web,<br/>Where you sought, there's only void—<br/>Nothingness awaits.</p>
        <a href="/">Go back home</a>
      </body>
    </html>
  `);
});

// --- Helper to render full HTML ---
function renderPage({ appString, preloadedState, title }) {
  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>${title}</title>
    <meta name="viewport" content="width=device-width,initial-scale=1" />
  </head>
  <body>
    <div id="root">${appString}</div>
    <script>window.__PRELOADED_STATE__ = ${JSON.stringify(
      preloadedState
    ).replace(/</g, "\\u003c")}</script>
    <script src="/dist/client.bundle.js"></script>
  </body>
</html>`;
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log("Server started on http://localhost:" + PORT)
);
