import React from "react";
import { hydrateRoot } from "react-dom/client";
import App from "./components/App";
import "./index.css";

const preloaded = window.__PRELOADED_STATE__ || {};
const container = document.getElementById("root");

hydrateRoot(
  container,
  React.createElement(App, {
    initialPosts: preloaded.posts || [],
    singlePostId: preloaded.currentPostId || null,
  })
);
