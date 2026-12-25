export type Post = {
  /** The end of the post's web address: /blog/<slug> */
  slug: string
  title: string
  author: string
  /** YYYY-MM-DD */
  date: string
  subjects: string[]
  image: string
  imageAlt: string
  /** Optional teaser for the blog page card. Defaults to the first paragraph. */
  summary?: string
  /** A string is a paragraph. { quote: "..." } is a large pull quote. */
  body: (string | { quote: string })[]
}

/** To add a post, copy a block and change it. Posts sort newest first. */
export const posts: Post[] = [
  {
    slug: "behind-the-scenes",
    title: "Behind the Scenes",
    author: "Noah Yi",
    date: "2026-08-01",
    subjects: ["Personal notes"],
    image:
      "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=900&q=85",
    imageAlt: "A busy city crossing at night, lit by neon signs",
    body: [
      "I want to begin by appreciating you for reading.",
      "We usually begin by researching the Religion beforehand through reading their scripture.",
      "Afterwards, we begin contacting different religious institutions about an interview (this step is the hardest part as there aren't many throughout Arizona).",
      { quote: "My favorite part is finding the clips." },
      "And finally, we take the interview and edit it. My favorite part is finding the clips. We usually look for clips that can have the most impact on people's lives.",
    ],
  },
]

export const sortedPosts = [...posts].sort((a, b) =>
  b.date.localeCompare(a.date),
)

export const paragraphs = (post: Post) =>
  post.body.filter((block): block is string => typeof block === "string")

export const findPost = (pathname: string) =>
  posts.find((post) => `/blog/${post.slug}` === pathname.replace(/\/+$/, ""))
