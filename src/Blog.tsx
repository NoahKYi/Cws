import { useState } from "react"
import { Link, useSearchParams } from "react-router"
import { findPost, paragraphs, sortedPosts } from "./posts"
import type { Post } from "./posts"
import "./blog.css"

type SidebarInterview = { id: number; title: string; guest: string }

const SITE_URL = "https://www.copingwithsuffering.com"

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  })

const readingTime = (post: Post) =>
  Math.max(1, Math.round(paragraphs(post).join(" ").split(/\s+/).length / 220))

function PostCard({ post }: { post: Post }) {
  return (
    <article className="blog-card">
      <div>
        <p className="blog-card-subject">{post.subjects[0]}</p>
        <h2>
          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
        </h2>
        <p className="blog-card-summary">
          {post.summary ?? paragraphs(post)[0]}
        </p>
        <p className="blog-card-meta">
          By {post.author} ·{" "}
          <time dateTime={post.date}>{formatDate(post.date)}</time> ·{" "}
          {readingTime(post)} min read
        </p>
      </div>
      <img src={post.image} alt="" width={900} height={600} decoding="async" />
    </article>
  )
}

function PostArticle({ post }: { post: Post }) {
  return (
    <article className="blog-post">
      <h1 className="blog-title">
        <span>{post.title}</span>
      </h1>
      <p className="blog-byline">
        By {post.author} · <time dateTime={post.date}>{formatDate(post.date)}</time>{" "}
        · {readingTime(post)} min read
      </p>
      <div className="blog-body">
        <img
          className="blog-cover"
          src={post.image}
          alt={post.imageAlt}
          width={900}
          height={600}
          decoding="async"
        />
        {post.body.map((block, index) =>
          typeof block === "string" ? (
            <p key={index}>{block}</p>
          ) : (
            <blockquote key={index}>{block.quote}</blockquote>
          ),
        )}
      </div>
    </article>
  )
}

function ShareLinks({ post }: { post: Post }) {
  const [copyLabel, setCopyLabel] = useState("Copy link")
  const url = `${SITE_URL}/blog/${post.slug}`
  const u = encodeURIComponent(url)
  const t = encodeURIComponent(post.title)
  const links = [
    ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ["X", `https://x.com/intent/post?url=${u}&text=${t}`],
    ["WhatsApp", `https://wa.me/?text=${t}%20${u}`],
  ]
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopyLabel("Copied")
    } catch {
      setCopyLabel(url)
    }
  }
  return (
    <div className="blog-links">
      {links.map(([name, href]) => (
        <a key={name} href={href} target="_blank" rel="noreferrer">
          {name}
        </a>
      ))}
      <button type="button" onClick={copy} aria-live="polite">
        {copyLabel}
      </button>
    </div>
  )
}

function PostPage({
  post,
  onSubscribe,
}: {
  post: Post
  onSubscribe: () => void
}) {
  return (
    <div className="blog-single">
      <PostArticle post={post} />
      <div className="blog-signup">
        <h2>stay in the loop</h2>
        <p>New interviews and clips, sent to you directly.</p>
        <button type="button" className="blog-button" onClick={onSubscribe}>
          Count me in
        </button>
      </div>
      <div className="blog-end">
        <h2>Share this post</h2>
        <ShareLinks key={post.slug} post={post} />
        <h2>Filed under</h2>
        <div className="blog-links">
          {post.subjects.map((subject) => (
            <Link
              key={subject}
              to={`/blog?subject=${encodeURIComponent(subject)}`}
            >
              {subject}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

function BlogIndex({
  interviews,
  onSubscribe,
}: {
  interviews: SidebarInterview[]
  onSubscribe: () => void
}) {
  const [params] = useSearchParams()
  const subject = params.get("subject") ?? ""
  const visible = sortedPosts.filter(
    (post) => !subject || post.subjects.includes(subject),
  )
  return (
    <div className="blog-columns">
      <aside className="blog-sidebar" aria-label="Blog sidebar">
        <section>
          <h2>stay in the loop</h2>
          <div>
            <p>New interviews and clips, sent to you directly.</p>
            <button type="button" className="blog-button" onClick={onSubscribe}>
              Count me in
            </button>
          </div>
        </section>
        <section>
          <h2>interviews</h2>
          <div>
            {interviews.map((interview) => (
              <Link
                key={interview.id}
                className="blog-interview"
                to="/interviews"
              >
                <b>{interview.title}</b>
                {interview.guest}
              </Link>
            ))}
          </div>
        </section>
      </aside>
      <div className="blog-list">
        {subject && (
          <p className="blog-filter">
            Filed under: {subject} <Link to="/blog">Clear</Link>
          </p>
        )}
        {visible.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
        {visible.length === 0 && (
          <p className="blog-empty" role="status">
            No posts here yet.
          </p>
        )}
      </div>
    </div>
  )
}

export default function Blog({
  pathname,
  interviews,
  onSubscribe,
}: {
  pathname: string
  interviews: SidebarInterview[]
  onSubscribe: () => void
}) {
  const isIndex = pathname.replace(/\/+$/, "") === "/blog"
  const post = findPost(pathname)
  const BannerTitle = isIndex ? "h1" : "p"
  return (
    <div className={isIndex ? "blog-sheet is-index" : "blog-sheet"}>
      <Link className="blog-banner" to="/blog" aria-label="The blog">
        <img
          src={`${import.meta.env.BASE_URL}logo.png`}
          alt=""
          width={256}
          height={256}
        />
        <BannerTitle>
          The <em>Blog</em>
        </BannerTitle>
      </Link>
      {!isIndex && (
        <nav className="blog-all" aria-label="Blog">
          <Link to="/blog">See All Posts</Link>
        </nav>
      )}
      {isIndex ? (
        <BlogIndex
          interviews={interviews}
          onSubscribe={onSubscribe}
        />
      ) : post ? (
        <PostPage post={post} onSubscribe={onSubscribe} />
      ) : (
        <div className="blog-single">
          <h1 className="blog-title">
            <span>Post not found</span>
          </h1>
        </div>
      )}
    </div>
  )
}
