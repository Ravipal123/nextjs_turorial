export const metadata = {
    title: "Blog",
}

const Blog = async ({params, searchParams}) => {
    // const {blogId} = await params;
    // console.log(blogId);

    return (
        <h1>This is blog page</h1>
    );
}

export default Blog;

// 🚀 1. Dynamic Routes [slug]
// 📌 What it does:

// Matches only one URL segment

// 📁 Example:
// app/blog/[slug]/page.js
// 🌐 Matches:
// ✅ /blog/post-1
// ❌ /blog/2025/post-1 (too many segments)
// 🧠 Params:
// params.slug = "post-1"
// 💡 Use when:
// Single-level dynamic pages
// (blog post, product page, user profile)


// 🚀 2. Catch-all Routes [...slug]
// 📌 What it does:

// Matches multiple URL segments (1 or more)

// 📁 Example:
// app/blog/[...slug]/page.js
// 🌐 Matches:
// ✅ /blog/a
// ✅ /blog/a/b
// ✅ /blog/a/b/c
// 🧠 Params:
// params.slug = ["a", "b", "c"]
// ❌ Does NOT match:
// /blog (no segment)


// 🚀 3. Optional Catch-all [[...slug]]
// 📌 What it does:

// Matches zero or more segments

// 📁 Example:
// app/blog/[[...slug]]/page.js
// 🌐 Matches:
// ✅ /blog
// ✅ /blog/a
// ✅ /blog/a/b
// 🧠 Params:
// params.slug = undefined   // for /blog
// 🚀 4. Nested Routes (Folders)
// 📌 What it does:

// Uses folder structure to define routes

// 📁 Example:
// app/blog/2025/post/page.js
// 🌐 Matches:
// /blog/2025/post
// 🧠 No dynamic params unless you add [ ]
// 🔥 Combine Nested + Dynamic
// app/blog/[year]/[slug]/page.js
// 🌐 Matches:
// /blog/2025/my-post
// 🧠 Params:
// params.year = "2025"
// params.slug = "my-post"