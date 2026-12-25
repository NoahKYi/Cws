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

function PostArticle({ post, full = false }: { post: Post; full?: boolean }) {
  const Title = full ? "h1" : "h2"
  return (
    <article className="blog-post">
      <Title className="blog-title">
        <span>
          {full ? (
            post.title
          ) : (
            <Link to={`/blog/${post.slug}`}>{post.title}</Link>
          )}
        </span>
      </Title>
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
          ) : full ? (
            <blockquote key={index}>{block.quote}</blockquote>
          ) : null,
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
      <PostArticle post={post} full />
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
  query,
  onQueryChange,
  onSubscribe,
}: {
  interviews: SidebarInterview[]
  query: string
  onQueryChange: (query: string) => void
  onSubscribe: () => void
}) {
  const [params, setParams] = useSearchParams()
  const subject = params.get("subject") ?? ""
  const subjects = [...new Set(sortedPosts.flatMap((post) => post.subjects))]
  const needle = query.trim().toLowerCase()
  const visible = sortedPosts.filter(
    (post) =>
      (!subject || post.subjects.includes(subject)) &&
      [post.title, ...paragraphs(post)].join(" ").toLowerCase().includes(needle),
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
          <h2>archives</h2>
          <div>
            <label htmlFor="blog-search">Search posts</label>
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
            />
            <label htmlFor="blog-subject">Browse by subject</label>
            <select
              id="blog-subject"
              value={subject}
              onChange={(event) =>
                setParams(
                  event.target.value ? { subject: event.target.value } : {},
                  { replace: true, preventScrollReset: true },
                )
              }
            >
              <option value="">All subjects</option>
              {subjects.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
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
        {visible.map((post) => (
          <PostArticle key={post.slug} post={post} />
        ))}
        {visible.length === 0 && (
          <p className="blog-empty" role="status">
            No posts match. Try another word or subject.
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
  const [query, setQuery] = useState("")
  const isIndex = pathname.replace(/\/+$/, "") === "/blog"
  const post = findPost(pathname)
  const BannerTitle = isIndex ? "h1" : "p"
  return (
    <div className="blog-sheet">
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
      <nav className="blog-all" aria-label="Blog">
        {/* Also clears any search or subject filter on the blog page. */}
        <Link to="/blog" onClick={() => setQuery("")}>
          See All Posts
        </Link>
      </nav>
      {isIndex ? (
        <BlogIndex
          interviews={interviews}
          query={query}
          onQueryChange={setQuery}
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
