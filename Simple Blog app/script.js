// ===========================
//  Simple Blog App — script.js
// ===========================

let posts = [];

try {
  posts = JSON.parse(localStorage.getItem("blog_posts")) || [];
} catch (e) {
  posts = [];
}

// ---- Persist to localStorage ----
function save() {
  try {
    localStorage.setItem("blog_posts", JSON.stringify(posts));
  } catch (e) {
    console.warn("Could not save to localStorage:", e);
  }
}

// ---- Toast notification ----
function showToast(msg, icon = "ti-check") {
  const t = document.getElementById("toast");
  t.innerHTML = `<i class="ti ${icon}" aria-hidden="true"></i> ${msg}`;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 2200);
}

// ---- Character counter ----
function updateChar(inputId, countId, max) {
  const len = document.getElementById(inputId).value.length;
  document.getElementById(countId).textContent = len;
}

// ---- Escape HTML to prevent XSS ----
function escHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ---- Format date ----
function fmtDate(ts) {
  return new Date(ts).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// ---- Render all posts ----
function render() {
  const container = document.getElementById("posts-container");
  const badge = document.getElementById("count-badge");

  badge.textContent = posts.length + (posts.length === 1 ? " post" : " posts");

  if (!posts.length) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="ti ti-notebook" aria-hidden="true"></i>
        No posts yet. Write your first one above!
      </div>`;
    return;
  }

  const cards = [...posts]
    .reverse()
    .map((post, reverseIndex) => {
      const realIndex = posts.length - 1 - reverseIndex;
      return buildCard(post, realIndex);
    })
    .join("");

  container.innerHTML = `<div class="posts-list">${cards}</div>`;
}

// ---- Build a single post card ----
function buildCard(post, index) {
  const liked = post.liked ? "liked" : "";
  const likes = post.likes || 0;

  return `
    <div class="post-card" id="card-${index}">
      <div class="post-meta">
        <span class="post-tag">
          <i class="ti ti-tag" aria-hidden="true" style="font-size:11px;"></i>
          post
        </span>
        <span class="post-date">
          <i class="ti ti-clock" aria-hidden="true" style="font-size:12px;"></i>
          ${fmtDate(post.ts)}
        </span>
      </div>

      <div class="post-title">${escHtml(post.title)}</div>
      <div class="post-body">${escHtml(post.content)}</div>

      <div class="post-footer">
        <button class="like-btn ${liked}" onclick="toggleLike(${index})" aria-label="Like this post">
          <i class="ti ti-heart" aria-hidden="true"></i>
          ${likes}
        </button>
        <button class="del-btn" onclick="deletePost(${index})" aria-label="Delete this post">
          <i class="ti ti-trash" aria-hidden="true"></i>
          Delete
        </button>
      </div>
    </div>`;
}

// ---- Add new post ----
function addPost() {
  const titleEl = document.getElementById("title");
  const contentEl = document.getElementById("content");

  const title = titleEl.value.trim();
  const content = contentEl.value.trim();

  if (!title || !content) {
    showToast("Please fill in both fields", "ti-alert-circle");
    return;
  }

  posts.push({
    title,
    content,
    ts: Date.now(),
    likes: 0,
    liked: false,
  });

  save();

  // Clear inputs & counters
  titleEl.value = "";
  contentEl.value = "";
  document.getElementById("tc").textContent = "0";
  document.getElementById("cc").textContent = "0";

  render();
  showToast("Post published!", "ti-check");
}

// ---- Delete a post ----
function deletePost(index) {
  posts.splice(index, 1);
  save();
  render();
  showToast("Post deleted", "ti-trash");
}

// ---- Like / unlike a post ----
function toggleLike(index) {
  posts[index].liked = !posts[index].liked;
  posts[index].likes = (posts[index].likes || 0) + (posts[index].liked ? 1 : -1);
  save();
  render();
}

// ---- Wire up character counters ----
document.getElementById("title").addEventListener("input", function () {
  updateChar("title", "tc", 100);
});

document.getElementById("content").addEventListener("input", function () {
  updateChar("content", "cc", 600);
});

// ---- Wire up publish button ----
document.getElementById("pub-btn").addEventListener("click", addPost);

// ---- Allow Enter key in title to jump to content ----
document.getElementById("title").addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    document.getElementById("content").focus();
  }
});

// ---- Allow Ctrl+Enter in content to submit ----
document.getElementById("content").addEventListener("keydown", function (e) {
  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
    addPost();
  }
});

// ---- Initial render ----
render();
