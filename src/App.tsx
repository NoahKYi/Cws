import { useEffect, useRef, useState } from "react"
import type { ReactNode } from "react"
import {
  createBrowserRouter,
  Link,
  RouterProvider,
  ScrollRestoration,
  useLocation,
} from "react-router"
import Blog from "./Blog"
import "./interviews.css"
import "./clips.css"
import "./about.css"
import "./home.css"
import { findPost, paragraphs, posts } from "./posts"
const heroImage = (size: number) =>
  `${import.meta.env.BASE_URL}images/noah-yi-interviews-imam-ahmed-basheer-${size}.webp`
const candleLogo = `${import.meta.env.BASE_URL}logo.png`
const interviewHero768 = heroImage(768)
const interviewHero1280 = heroImage(1280)
const interviewHero1920 = heroImage(1920)

type Platform = "YouTube" | "TikTok" | "Instagram"
type Video = {
  id: number
  title: string
  category: string
  platform: Platform
  image: string
  duration: string
  date: string
  description: string
  videoUrl: string
  /** The video has black bars above and below; fills them with a blurred copy. */
  letterboxed?: boolean
  /** Shows this clip as a "What's on your mind?" topic on the homepage. */
  topic?: string
}
const photos = {
  buddhism:
    "https://images.unsplash.com/photo-1701511114993-64289ca7f621?auto=format&fit=crop&w=1600&q=85",
  islam:
    "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=900&q=85",
  christianity:
    "https://images.unsplash.com/photo-1609506905005-81ca4ed0a4f1?auto=format&fit=crop&w=900&q=85",
  islam2:
    "https://images.unsplash.com/photo-1551291420-91160f3d4961?auto=format&fit=crop&w=900&q=85",
  buddhism2:
    "https://images.unsplash.com/photo-1544486961-bf701528b823?auto=format&fit=crop&w=900&q=85",
}
const videos: Video[] = [
  {
    id: 1,
    title: "Traits of Enlightenment",
    topic: "Finding peace",
    category: "Buddhism",
    platform: "YouTube",
    image: photos.buddhism,
    duration: "0:55",
    date: "2025-05-27",
    description: "What it means to be Enlightened in the Buddhist perspective",
    videoUrl: "https://www.youtube.com/shorts/ImuuoLOsaW8",
    letterboxed: true,
  },
  {
    id: 2,
    title: "Islam & Action",
    topic: "Taking action",
    category: "Islam",
    platform: "YouTube",
    image: photos.islam,
    duration: "0:16",
    date: "2025-08-05",
    description:
      "Islam is ultimately a faith of Action, explore what that means in this video",
    videoUrl: "https://www.youtube.com/shorts/MTCRD37P-0E",
  },
  {
    id: 3,
    title: "Forgiveness",
    topic: "Forgiving someone",
    category: "Islam",
    platform: "YouTube",
    image: photos.islam2,
    duration: "0:20",
    date: "2026-08-09",
    description: "Forgiveness is an act that is ultimately up to you.",
    videoUrl: "https://www.youtube.com/shorts/qddXsm4N6Ms",
  },
  {
    id: 4,
    title: "On Materialism",
    topic: "Letting go",
    category: "Buddhism",
    platform: "YouTube",
    image: photos.buddhism,
    duration: "0:38",
    date: "2026-09-27",
    description:
      "There is only one true joy that goes beyond 'stuff'. 'the less you have, the more you truly possess'",
    videoUrl: "https://www.youtube.com/shorts/RCUJn-K2Gac",
  },
  {
    id: 5,
    title: "On Living Life",
    topic: "What matters in life",
    category: "Buddhism",
    platform: "YouTube",
    image: photos.buddhism2,
    duration: "0:16",
    date: "2026-09-20",
    description:
      "How does a Buddhist monk live their life? What is important? What isn't?",
    videoUrl: "https://www.youtube.com/shorts/x9OZvpLQTXQ",
  },
  /** {
    id: 6,
    title: "A postcard from the coast",
    category: "TRAVEL DIARY",
    platform: "YouTube",
    image: photos.c,
    duration: "0:32",
    date: "2025-05-28",
    description:
      "Sun-warmed streets and that impossible shade of blue. Consider this your invitation to take the long way home.",
}, **/
]
type Interview = Video & {
  /** One line for the interview card. The full description shows when featured. */
  summary: string
  guest: string
  role: string
  episode: string
  topic: string
}
const interviews: Interview[] = [
  {
    id: 101,
    title: "Buddhism",
    category: "THE INTERVIEW SERIES",
    platform: "YouTube",
    image: candleLogo,
    duration: "49:56",
    date: "2026-01-12",
    guest: "Temple Abbot Thich Tinh Nghiem and Mr. Paul Cao",
    role: "Buddhist Practitioners",
    episode: "01",
    summary:
      "Enlightenment and the Eightfold Path, explained by those who practice them.",
    topic: "Buddhism",
    description:
      "Interview with a Buddhist practitioner to understand Enlightenment and the Eightfold Path. Special thanks to the Temple Abbot Thich Tinh Nghiem for your wisdom and to Paul Cao for the thoughtful translation.",
    videoUrl: "https://www.youtube.com/watch?v=yO7PIvXIglo&t=91s",
  },
  {
    id: 102,
    title: "Islam",
    category: "THE INTERVIEW SERIES",
    platform: "YouTube",
    image: candleLogo,
    duration: "50:23",
    date: "2026-07-11",
    guest: "Mr. Ahmed Basheer",
    role: "Associate Imam",
    episode: "02",
    summary:
      "The foundations of Islam, and what its teachings say about suffering and purpose.",
    topic: "Exploring Islam",
    description:
      "In this interview, we explore Islam through historical, cultural, and contemporary perspectives. Associate Imam Mr. Ahmed Basheer discusses the foundations of Islam, its cultural significance, and how Islamic teachings can help us better understand suffering, purpose, and the human experience.",
    videoUrl: "https://www.youtube.com/watch?v=xvKO6Wwra34&t=7s",
  },
  {
    id: 103,
    title: "Christianity",
    category: "THE INTERVIEW SERIES",
    platform: "YouTube",
    image: candleLogo,
    duration: "",
    date: "2026-10-12",
    guest: "Michael Chaffin",
    role: "Minister",
    episode: "03",
    summary:
      "Understanding Christianity and using it to better our lives.",
    topic: "Exploring Addiction, Salvation, Sin, and more",
    description: "Understanding Christianity and using it to better our lives.",
    videoUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID",
  },
]
function parseYouTubeVideoId(videoUrl: string) {
  if (videoUrl.includes("YOUR_VIDEO_ID")) return null

  try {
    const url = new URL(videoUrl)
    return url.hostname === "youtu.be"
      ? (url.pathname.split("/").filter(Boolean)[0] ?? null)
      : (url.searchParams.get("v") ??
          url.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1] ??
          null)
  } catch {
    return null
  }
}

function isVerticalVideo(video: Video) {
  return /\/shorts\//.test(video.videoUrl)
}

type Thumbnail = { src: string; srcSet?: string; width: number; height: number }

/**
 * Responsive YouTube thumbnails: the creator-chosen cover in sizes the browser
 * can pick from (WebP for regular videos, the vertical cover for Shorts).
 */
function getVideoThumbnail(video: Video): Thumbnail {
  const id = parseYouTubeVideoId(video.videoUrl)
  if (!id) return { src: video.image, width: 900, height: 600 }
  if (isVerticalVideo(video)) {
    const small = `https://i.ytimg.com/vi/${id}/frame0.jpg`
    return {
      src: small,
      srcSet: `${small} 480w, https://i.ytimg.com/vi/${id}/oar2.jpg 1080w`,
      width: 270,
      height: 480,
    }
  }
  return {
    src: `https://i.ytimg.com/vi/${id}/mqdefault.jpg`,
    srcSet: `https://i.ytimg.com/vi_webp/${id}/mqdefault.webp 320w, https://i.ytimg.com/vi_webp/${id}/maxresdefault.webp 1280w`,
    width: 320,
    height: 180,
  }
}

function getVideoThumbnailUrl(video: Video) {
  return getVideoThumbnail(video).src
}

/** Largest thumbnail, for search engines (structured data). */
function getVideoThumbnailFullUrl(video: Video) {
  const id = parseYouTubeVideoId(video.videoUrl)
  if (!id) return video.image
  return isVerticalVideo(video)
    ? `https://i.ytimg.com/vi/${id}/oar2.jpg`
    : `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`
}

function getVideoEmbedUrl(video: Video) {
  if (video.videoUrl.includes("YOUR_VIDEO_ID")) return null

  try {
    const url = new URL(video.videoUrl)

    const youtubeVideoId = parseYouTubeVideoId(video.videoUrl)
    if (youtubeVideoId) {
      const time = url.searchParams.get("t") ?? url.searchParams.get("start")
      const timeParts = time?.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/)
      const seconds = timeParts
        ? Number(timeParts[1] ?? 0) * 3600 +
          Number(timeParts[2] ?? 0) * 60 +
          Number(timeParts[3] ?? 0)
        : 0
      const params = new URLSearchParams({ autoplay: "1", rel: "0" })
      if (seconds) params.set("start", String(seconds))

      return `https://www.youtube.com/embed/${youtubeVideoId}?${params}`
    }

    if (url.hostname.endsWith("tiktok.com")) {
      const videoId = url.pathname.match(/\/video\/(\d+)/)?.[1]
      return videoId
        ? `https://www.tiktok.com/player/v1/${videoId}?autoplay=1`
        : null
    }

    const post = url.hostname.endsWith("instagram.com")
      ? url.pathname.match(/^\/(p|reel|tv)\/([^/]+)/)
      : null
    return post
      ? `https://www.instagram.com/${post[1]}/${post[2]}/embed/`
      : null
  } catch {
    return null
  }
}

function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: string
  size?: number
  className?: string
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {name === "arrow" ? (
        <>
          <path d="M4 12h15M13 6l6 6-6 6" />
        </>
      ) : name === "diagonal" ? (
        <path d="M6 18 18 6M6 6h12v12" />
      ) : name === "play" ? (
        <path d="m7 5 11 7-11 7Z" fill="currentColor" stroke="none" />
      ) : name === "search" ? (
        <>
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m16 16 4 4" />
        </>
      ) : name === "close" ? (
        <path d="m6 6 12 12M6 18 18 6" />
      ) : name === "YouTube" ? (
        <>
          <rect x="2" y="5" width="20" height="14" rx="4" />
          <path d="m10 9 5 3-5 3Z" fill="currentColor" stroke="none" />
        </>
      ) : name === "Instagram" ? (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
        </>
      ) : name === "TikTok" ? (
        <>
          <path d="M14 3v12a4 4 0 1 1-4-4M14 3c0 4 3 5 6 5" />
        </>
      ) : name === "mail" ? (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 6 9 7 9-7" />
        </>
      ) : name === "menu" ? (
        <path d="M4 6h16M4 12h16M4 18h16" />
      ) : (
        <path d="m6 9 6 6 6-6" />
      )}
    </svg>
  )
}
function Modal({
  children,
  title,
  onClose,
  className,
}: {
  children: ReactNode
  title: string
  onClose: () => void
  className?: string
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      dialog?.close()
      document.body.style.overflow = overflow
    }
  }, [])
  return (
    <dialog
      ref={ref}
      className={className ? `modal ${className}` : "modal"}
      aria-label={title}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <button
        className="modal-close icon-button"
        aria-label="Close dialog"
        onClick={onClose}
      >
        <Icon name="close" />
      </button>
      {children}
    </dialog>
  )
}
function Site() {
  const { pathname } = useLocation()
  const isAbout = pathname === "/about"
  const isJournal = /^\/blog(\/|$)/.test(pathname)
  const postTitle = isJournal ? findPost(pathname)?.title : undefined
  const isInterviews = pathname === "/interviews"
  const isPrivacy = pathname === "/privacy"
  const isTerms = pathname === "/terms"
  const isSubpage = isAbout || isJournal || isInterviews || isPrivacy || isTerms
  useEffect(() => {
    document.title = isAbout
      ? "About Us · Coping with Suffering"
      : isJournal
        ? `${postTitle ?? "Blog"} · Coping with Suffering`
        : isInterviews
          ? "Interviews · Coping with Suffering"
          : isPrivacy
            ? "Privacy Policy · Coping with Suffering"
            : isTerms
              ? "Terms of Service · Coping with Suffering"
              : "Coping with Suffering"
  }, [isAbout, isJournal, postTitle, isInterviews, isPrivacy, isTerms])
  const [showAll, setShowAll] = useState(false)
  const [activeVideo, setActiveVideo] = useState<Video | null>(null)
  const [subscribeOpen, setSubscribeOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const activeVideoEmbedUrl = activeVideo ? getVideoEmbedUrl(activeVideo) : null
  const currentInterviews = [...interviews].sort((a, b) => {
    const availabilityDifference =
      Number(Boolean(getVideoEmbedUrl(b))) -
      Number(Boolean(getVideoEmbedUrl(a)))

    return availabilityDifference || b.date.localeCompare(a.date)
  })
  const latestInterview = currentInterviews[0]
  const sortedVideos = [...videos].sort((a, b) => b.date.localeCompare(a.date))
  const visible = showAll ? sortedVideos : sortedVideos.slice(0, 5)
  const subscribe = (event: React.FormEvent) => {
    event.preventDefault()
    try {
      localStorage.setItem("elsewhere-newsletter-interest", email)
    } catch {
      /* Signup remains usable when storage is unavailable. */
    }
    setSubscribed(true)
  }
  return (
    <>
      <ScrollRestoration />
      <SeoData />
      <header
        className={isSubpage ? "site-header" : "site-header header-overlay"}
      >
        <div className="header-inner">
          <Link
            to="/"
            className="wordmark brand-long"
            aria-label="Coping with Suffering home"
          >
            <img
              className="brand-logo"
              src={`${import.meta.env.BASE_URL}images/candle-logo-64.webp`}
              alt=""
              width={32}
              height={32}
            />
            Coping with Suffering
          </Link>
          <nav
            className={mobileMenu ? "main-nav is-open" : "main-nav"}
            aria-label="Main navigation"
          >
            <Link
              className={!isSubpage ? "nav-active" : undefined}
              to="/"
              aria-current={!isSubpage ? "page" : undefined}
              onClick={() => setMobileMenu(false)}
            >
              Home
            </Link>
            <Link
              to="/interviews"
              className={isInterviews ? "nav-active" : undefined}
              aria-current={isInterviews ? "page" : undefined}
              onClick={() => setMobileMenu(false)}
            >
              Interviews
            </Link>
            <Link
              to="/blog"
              className={isJournal ? "nav-active" : undefined}
              aria-current={isJournal ? "page" : undefined}
              onClick={() => setMobileMenu(false)}
            >
              Blog
            </Link>
            <Link
              to="/about"
              className={isAbout ? "nav-active" : undefined}
              aria-current={isAbout ? "page" : undefined}
              onClick={() => setMobileMenu(false)}
            >
              About Us
            </Link>
          </nav>
          <div className="header-actions">
            <button
              className="subscribe-button"
              onClick={() => setSubscribeOpen(true)}
            >
              Stay in the loop <Icon name="diagonal" size={15} />
            </button>
            <button
              className="mobile-toggle icon-button"
              aria-label="Toggle navigation"
              aria-expanded={mobileMenu}
              onClick={() => setMobileMenu(!mobileMenu)}
            >
              <Icon name={mobileMenu ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </header>
      <main
        className={
          isJournal || isInterviews || isAbout ? "page-container blog-main" : "page-container"
        }
      >
        {isAbout ? (
          <AboutPage />
        ) : isPrivacy ? (
          <LegalPage kind="privacy" />
        ) : isTerms ? (
          <LegalPage kind="terms" />
        ) : isInterviews ? (
          <InterviewsPage
            interviews={currentInterviews}
            onPlay={setActiveVideo}
          />
        ) : isJournal ? (
          <Blog
            pathname={pathname}
            onSubscribe={() => setSubscribeOpen(true)}
          />
        ) : (
          <>
            <section className="hero hero-landing" aria-labelledby="hero-title">
              <img
                className="landing-image"
                src={interviewHero1920}
                srcSet={`${interviewHero768} 768w, ${interviewHero1280} 1280w, ${interviewHero1920} 1920w`}
                sizes="100vw"
                alt="Noah Yi (left) interviews Associate Imam Ahmed Basheer (right), the two seated facing each other on a teal patterned rug"
                width={1920}
                height={1080}
                fetchPriority="high"
                decoding="async"
              />
              <div className="landing-shade" aria-hidden="true" />
              <div className="hero-copy">
                <div className="eyebrow">
                  <span className="" /> NOAH YI with MR. AHMED BASHEER
                  {/*<em>What is Islam?</em> */}
                </div>
                <h1 id="hero-title">
                  Exploring
                  <br />
                  <em>Peace</em>
                </h1>
                <p>
                  Honest conversations with faith leaders about addiction,
                  trauma and pain.
                </p>
                <div className="hero-actions">
                  <button
                    type="button"
                    className="hero-watch"
                    onClick={() => setActiveVideo(latestInterview)}
                  >
                    <Icon name="play" size={20} /> Watch the latest interview
                  </button>
                  <Link className="hero-all" to="/interviews">
                    See all interviews
                  </Link>
                </div>
                <div className="hero-social">
                  <a
                    href="https://www.youtube.com/@copingwithsuffering "
                    target="_blank"
                    rel="noreferrer"
                    aria-label="YouTube"
                  >
                    <Icon name="YouTube" size={19} />
                  </a>
                  <a
                    href="https://www.tiktok.com/@copingwithsuffering "
                    target="_blank"
                    rel="noreferrer"
                    aria-label="TikTok"
                  >
                    <Icon name="TikTok" size={18} />
                  </a>
                  <a
                    href="https://www.instagram.com/copingwithsuffering/?hl=it "
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                  >
                    <Icon name="Instagram" size={18} />
                  </a>
                </div>
              </div>
              <button
                className="landing-feature"
                onClick={() => setActiveVideo(latestInterview)}
                aria-label={`Watch our latest interview: ${latestInterview.title}`}
              >
                <span className="landing-feature-play">
                  <Icon name="play" size={22} />
                </span>
                <span className="landing-feature-copy">
                  <span className="landing-feature-label">
                    LATEST INTERVIEW
                    {latestInterview.duration &&
                      ` · ${latestInterview.duration}`}
                  </span>
                  <span className="landing-feature-title">
                    {latestInterview.title}
                  </span>
                </span>
                <Icon name="diagonal" size={18} />
              </button>
            </section>
            <section className="topics" aria-labelledby="topics-title">
              <h2 id="topics-title">What’s on your mind?</h2>
              <p>Pick one for a clip under a minute.</p>
              <ul>
                {videos
                  .filter((clip) => clip.topic)
                  .map((clip) => (
                    <li key={clip.id}>
                      <button type="button" onClick={() => setActiveVideo(clip)}>
                        {clip.topic}
                      </button>
                    </li>
                  ))}
              </ul>
            </section>
            <section className="videos-section" id="videos">
              <div className="section-heading">
                <div>
                  <h2>
                    Some Clips<span>.</span>
                  </h2>
                </div>
                <span className="section-aside">
                  Across different platforms
                </span>
              </div>
              <ul className="clip-row">
                {visible.map((clip) => (
                  <ClipCard
                    key={clip.id}
                    clip={clip}
                    onPlay={() => setActiveVideo(clip)}
                  />
                ))}
              </ul>
              {videos.length > 5 && (
                <div className="view-all">
                  <button
                    className="outline-button"
                    onClick={() => setShowAll(!showAll)}
                  >
                    {showAll ? "Show less" : "A little more to explore"}
                    <Icon name={showAll ? "close" : "arrow"} size={16} />
                  </button>
                </div>
              )}
            </section>
            <section
              className="interviews-section"
              id="interviews"
              aria-labelledby="interviews-title"
            >
              <div className="section-heading">
                <div>
                  <h2 id="interviews-title">
                    Current Interviews<span>.</span>
                  </h2>
                </div>
                <span className="section-aside">
                  Watch full interviews on Spotify & Youtube
                </span>
              </div>
              <InterviewList
                interviews={currentInterviews}
                onPlay={setActiveVideo}
                compact
              />
            </section>
            <section className="newsletter">
              <div className="newsletter-symbol">
                <Icon name="mail" size={33} />
              </div>
              <div className="newsletter-copy">
                <div className="eyebrow muted">
                  A MAILING LIST (work in progress)
                </div>
                <h2>Join the Mailing List!</h2>
                <p>New interviews and clips will be sent to you directly.</p>
              </div>
              <button
                className="primary-button"
                onClick={() => setSubscribeOpen(true)}
              >
                Count me in <Icon name="arrow" size={18} />
              </button>
            </section>
          </>
        )}
      </main>
      <footer className="site-footer-wrap">
        <p className="footer-help">
          <b>Need help now?</b> In the US, <a href="tel:988">call</a> or{" "}
          <a href="sms:988">text</a> 988, any time. Elsewhere,{" "}
          <a href="https://findahelpline.com" target="_blank" rel="noreferrer">
            find a helpline
          </a>
          .
        </p>
        <div className="site-footer">
          <Link
            to="/"
            className="wordmark brand-long"
            aria-label="Coping with Suffering home"
          >
            <img
              className="brand-logo"
              src={`${import.meta.env.BASE_URL}images/candle-logo-64.webp`}
              alt=""
              width={32}
              height={32}
            />
            Coping with Suffering
          </Link>
          <span>
            © {new Date().getFullYear()} Noah Yi.
          </span>
          <nav className="footer-legal" aria-label="Legal">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </nav>
          <div>
            <a
              href="https://www.youtube.com/@copingwithsuffering"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
            >
              <Icon name="YouTube" size={18} />
            </a>
            <a
              href="https://www.tiktok.com/@copingwithsuffering "
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
            >
              <Icon name="TikTok" size={18} />
            </a>
            <a
              href="https://www.instagram.com/copingwithsuffering/?hl=it "
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <Icon name="Instagram" size={18} />
            </a>
            <a href="mailto:yinoah8@gmail.com" aria-label="Email Noah">
              <Icon name="mail" size={18} />
            </a>
          </div>
        </div>
      </footer>
      {activeVideo && (
        <Modal
          title={activeVideo.title}
          onClose={() => setActiveVideo(null)}
          className={
            isVerticalVideo(activeVideo) ? "modal-vertical" : undefined
          }
        >
          {activeVideoEmbedUrl ? (
            <iframe
              className="modal-video"
              src={activeVideoEmbedUrl}
              title={activeVideo.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <div className="modal-video modal-video-placeholder">
              <img src={getVideoThumbnailUrl(activeVideo)} alt={`Thumbnail for ${activeVideo.title}`} />
              <span>
                Add a valid {activeVideo.platform} video URL to display it here.
              </span>
            </div>
          )}
          <div className="modal-content">
            <h2>{activeVideo.title}</h2>
            <p>{activeVideo.description}</p>
            <a
              className="primary-button"
              href={activeVideo.videoUrl}
              target="_blank"
              rel="noreferrer"
            >
              Explore on {activeVideo.platform}
              <Icon name="diagonal" size={17} />
            </a>
          </div>
        </Modal>
      )}
      {subscribeOpen && (
        <Modal title="Stay in the loop" onClose={() => setSubscribeOpen(false)}>
          <div className="modal-content subscribe-content">
            <Icon name="mail" size={32} />
            <div className="eyebrow muted">
              LETTERS FROM COPING WITH SUFFERING
            </div>
            <h2>
              {subscribed ? "You’re on the list." : "A little more connection."}
            </h2>
            {subscribed ? (
              <>
                <p>
                  Thanks for being here. Your email has been saved on this
                  device.
                </p>
                <p className="demo-note">Currently in the works</p>
                <button
                  className="primary-button"
                  onClick={() => setSubscribeOpen(false)}
                >
                  Keep looking <Icon name="arrow" size={17} />
                </button>
              </>
            ) : (
              <>
                <p>New interviews, blogs, and more</p>
                <form onSubmit={subscribe}>
                  <label htmlFor="email">Your email address</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                  <button className="primary-button" type="submit">
                    Count me in <Icon name="arrow" size={17} />
                  </button>
                </form>
                <p className="demo-note">
                  Demo signup — saved locally, no emails sent.
                </p>
              </>
            )}
          </div>
        </Modal>
      )}
    </>
  )
}

function AboutPage() {
  return (
    <section className="blog-sheet is-index">
      <div className="blog-banner">
        <img src={candleLogo} alt="" width={256} height={256} />
        <h1>About Us</h1>
      </div>
      <div className="about-story">
        <div>
          <h2 className="blog-title">
            <span>An Uber Driver, Painter, and Construction Worker</span>
          </h2>
          <p>
            What do these all have in common? Our society places an
            unprecedented weight on 'figuring it out yourself', but that's not
            the way it should be. Our problems, addictions, and traumas should
            be attacked head on. For thousands of years, Religion has provided
            us with the tools necessary to work with our daily lives. Through
            these interviews, we hope you can find peace.
          </p>
          <p>
            Thank you for watching. Please contact me @{" "}
            <a href="mailto:yinoah8@gmail.com">yinoah8@gmail.com</a> if you have
            any questions or would like to be interviewed. Special thanks to
            Lawrence Yi for editing and filming.
          </p>
          <a className="about-button" href="mailto:yinoah8@gmail.com">
            Let’s make something <Icon name="arrow" size={17} />
          </a>
          <p className="about-handle">
            <a
              href="https://www.instagram.com/noahyiii/"
              target="_blank"
              rel="noreferrer"
            >
              @noahyiii
            </a>{" "}
            on Instagram
          </p>
        </div>
        <figure>
          <div className="about-portrait">
            <img
              src={interviewHero1920}
              width={1920}
              height={1080}
              decoding="async"
              alt="Noah Yi listening during an interview"
            />
          </div>
          <figcaption>Noah Yi, interviewer</figcaption>
        </figure>
      </div>
      <div className="blog-end">
        <h2>There’s more to explore</h2>
        <div className="blog-links">
          <Link to="/#videos">The videos</Link>
          <Link to="/interviews">The interviews</Link>
          <Link to="/blog">The blog</Link>
        </div>
      </div>
    </section>
  )
}

function ClipCard({ clip, onPlay }: { clip: Video; onPlay: () => void }) {
  const image = {
    ...getVideoThumbnail(clip),
    sizes: "240px",
    loading: "lazy" as const,
    decoding: "async" as const,
    onError: (event: React.SyntheticEvent<HTMLImageElement>) => {
      event.currentTarget.onerror = null
      event.currentTarget.srcset = ""
      event.currentTarget.src = clip.image
    },
  }
  return (
    <li className={clip.letterboxed ? "clip is-letterboxed" : "clip"}>
      <div className="clip-image">
        {clip.letterboxed && <img {...image} alt="" className="clip-blur" />}
        <img {...image} alt="" className="clip-photo" />
        <span className="clip-play">
          <Icon name="play" size={18} />
        </span>
        <span className="clip-duration">{clip.duration}</span>
      </div>
      <p className="clip-label">{clip.category}</p>
      <h3>
        <button
          type="button"
          onClick={onPlay}
          aria-label={`Watch clip: ${clip.title}`}
        >
          {clip.title}
        </button>
      </h3>
      <time dateTime={clip.date}>
        {new Date(`${clip.date}T12:00:00`).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}
      </time>
    </li>
  )
}

/** The newest interview you can watch leads; the rest follow as cards. */
function InterviewList({
  interviews,
  onPlay,
  compact = false,
}: {
  interviews: Interview[]
  onPlay: (interview: Interview) => void
  /** The homepage version: short descriptions, and small rows on phones. */
  compact?: boolean
}) {
  return (
    <ol className={compact ? "talk-list is-compact" : "talk-list"}>
      {interviews.map((interview, index) => {
        const available = Boolean(getVideoEmbedUrl(interview))
        const featured = index === 0 && available
        return (
          <li
            key={interview.id}
            className={`talk${featured ? " is-featured" : ""}${available ? "" : " is-soon"}`}
          >
            <div className="talk-image">
              <img
                {...getVideoThumbnail(interview)}
                sizes={featured ? "(max-width: 760px) 100vw, 720px" : "(max-width: 640px) 100vw, 560px"}
                alt=""
                loading="lazy"
                decoding="async"
                onError={(event) => {
                  event.currentTarget.onerror = null
                  event.currentTarget.srcset = ""
                  event.currentTarget.src = candleLogo
                  event.currentTarget.classList.add("is-candle")
                }}
                className={available ? undefined : "is-candle"}
              />
              {available && (
                <span className="talk-play">
                  <Icon name="play" size={featured ? 30 : 22} />
                </span>
              )}
              {interview.duration && (
                <span className="talk-duration">{interview.duration}</span>
              )}
            </div>
            <div className="talk-copy">
              <p className="talk-label">
                {featured ? "Latest interview · " : ""}Episode{" "}
                {Number(interview.episode)}
              </p>
              <h3>
                {available ? (
                  <button
                    type="button"
                    onClick={() => onPlay(interview)}
                    aria-label={`Watch ${interview.title}, with ${interview.guest}`}
                  >
                    {interview.title}
                  </button>
                ) : (
                  interview.title
                )}
              </h3>
              <p className="talk-summary">
                {featured && !compact
                  ? interview.description
                  : interview.summary}
              </p>
              <p className="talk-guest">
                {interview.guest}, {interview.role}
              </p>
              {available ? (
                <p className="talk-date">
                  <time dateTime={interview.date}>
                    {new Date(`${interview.date}T12:00:00`).toLocaleDateString(
                      "en-US",
                      { dateStyle: "long" },
                    )}
                  </time>
                </p>
              ) : (
                <p className="talk-soon">Coming soon</p>
              )}
              {featured && (
                <span className="talk-watch" aria-hidden="true">
                  Watch the interview <Icon name="arrow" size={17} />
                </span>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

function InterviewsPage({
  interviews,
  onPlay,
}: {
  interviews: Interview[]
  onPlay: (interview: Interview) => void
}) {
  return (
    <section className="blog-sheet is-index">
      <div className="blog-banner talk-banner">
        <img src={candleLogo} alt="" width={256} height={256} />
        <h1>The Interviews</h1>
      </div>
      <InterviewList interviews={interviews} onPlay={onPlay} />
    </section>
  )
}

const legalContent = {
  privacy: {
    title: "Privacy Policy",
    updated: "December 12, 2026",
    sections: [
      {
        heading: "What we collect",
        body: [
          "Coping with Suffering does not require an account, and we do not knowingly collect personal information from visitors.",
          "If you enter your email in the “Stay in the loop” form, it is currently saved only in your own browser’s local storage. It is not sent to us or to anyone else, and no emails are sent.",
          "If you email us directly, we will see your email address and anything you include in your message. We use it only to reply to you.",
        ],
      },
      {
        heading: "Embedded videos and third parties",
        body: [
          "Interviews and videos are embedded from YouTube and may link to TikTok, Instagram, and Spotify. When you play or visit that content, those services may collect information according to their own privacy policies.",
        ],
      },
      {
        heading: "Children",
        body: [
          "This site is not directed at children under 13, and we do not knowingly collect information from them.",
        ],
      },
      {
        heading: "Changes and contact",
        body: [
          "We may update this policy as the site changes. The date above shows when it was last updated. Questions? Email yinoah8@gmail.com.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    updated: "December 12, 2026",
    sections: [
      {
        heading: "Using this site",
        body: [
          "By using Coping with Suffering, you agree to these terms. If you do not agree, please do not use the site.",
        ],
      },
      {
        heading: "Not professional advice",
        body: [
          "The interviews, videos, and blog posts share personal and religious perspectives for educational purposes. They are not medical, psychological, legal, or other professional advice. If you are struggling, please reach out to a qualified professional or, in an emergency, call your local emergency number. In the U.S., you can call or text 988 for the Suicide & Crisis Lifeline.",
        ],
      },
      {
        heading: "Views expressed",
        body: [
          "Guests speak for themselves. Their views do not necessarily reflect the views of Coping with Suffering or of any institution they belong to.",
        ],
      },
      {
        heading: "Content and ownership",
        body: [
          "Unless otherwise noted, the content on this site belongs to Coping with Suffering. You are welcome to share links, but please do not republish full interviews or posts without permission.",
        ],
      },
      {
        heading: "Third-party links",
        body: [
          "This site links to and embeds content from services such as YouTube, TikTok, Instagram, and Spotify. We are not responsible for their content or practices.",
        ],
      },
      {
        heading: "No warranty",
        body: [
          "The site is provided “as is,” without warranties of any kind. To the extent allowed by law, we are not liable for any damages arising from your use of the site.",
        ],
      },
      {
        heading: "Changes and contact",
        body: [
          "We may update these terms from time to time. Questions? Email yinoah8@gmail.com.",
        ],
      },
    ],
  },
}

function LegalPage({ kind }: { kind: keyof typeof legalContent }) {
  const page = legalContent[kind]
  return (
    <article className="legal-page" aria-labelledby="legal-title">
      <Link to="/" className="about-back">
        <Icon name="arrow" size={16} />
        Back home
      </Link>
      <h1 id="legal-title">
        {page.title}
        <span className="accent">.</span>
      </h1>
      <p className="legal-updated">Last updated {page.updated}</p>
      {page.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
    </article>
  )
}

const SITE_URL = "https://www.copingwithsuffering.com"

function toIsoDuration(duration: string) {
  const parts = duration.split(":").map(Number)
  if (!duration || parts.some(Number.isNaN)) return undefined
  const [h, m, s] = parts.length === 3 ? parts : [0, ...parts]
  return `PT${h ? `${h}H` : ""}${m ? `${m}M` : ""}${s}S`
}

/** Canonical URL and schema.org data so search engines understand each page and its videos. */
function SeoData() {
  const { pathname } = useLocation()
  const youtubeVideos = [...interviews, ...videos].filter((video) =>
    parseYouTubeVideoId(video.videoUrl),
  )
  const post = findPost(pathname)
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "Coping with Suffering",
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/preview.jpg`,
        publisher: {
          "@type": "Person",
          name: "Noah Yi",
        },
      },
      {
        "@type": "ImageObject",
        contentUrl: `${SITE_URL}/images/noah-yi-interviews-imam-ahmed-basheer-1920.webp`,
        name: "Noah Yi interviews Associate Imam Ahmed Basheer",
        description:
          "Noah Yi and Associate Imam Ahmed Basheer seated facing each other during an interview for the Coping with Suffering series.",
        width: 1920,
        height: 1080,
      },
      ...(post
        ? [
            {
              "@type": "BlogPosting",
              headline: post.title,
              description: paragraphs(post)[0],
              image: post.image,
              datePublished: post.date,
              author: { "@type": "Person", name: post.author },
              url: `${SITE_URL}/blog/${post.slug}`,
            },
          ]
        : []),
      ...youtubeVideos.map((video) => {
        const id = parseYouTubeVideoId(video.videoUrl)
        return {
          "@type": "VideoObject",
          name: video.title,
          description: video.description || video.title,
          thumbnailUrl: [getVideoThumbnailFullUrl(video)],
          uploadDate: video.date,
          duration: toIsoDuration(video.duration),
          contentUrl: video.videoUrl,
          embedUrl: `https://www.youtube.com/embed/${id}`,
        }
      }),
    ],
  }
  return (
    <>
      <link rel="canonical" href={`${SITE_URL}${pathname === "/" ? "/" : pathname}`} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  )
}

const router = createBrowserRouter([
  { path: "/", Component: Site },
  { path: "/about", Component: Site },
  { path: "/blog", Component: Site },
  { path: "/blog/:slug", Component: Site },
  { path: "/interviews", Component: Site },
  { path: "/privacy", Component: Site },
  { path: "/terms", Component: Site },
])

/**
 * Warm the browser cache with images from the other pages once the current
 * page has finished loading, so switching pages shows them right away.
 */
function usePreloadImages() {
  useEffect(() => {
    const urls = [
      interviewHero1280,
      interviewHero1920,
      ...posts.map((post) => post.image),
      ...[...videos, ...interviews].map(getVideoThumbnailUrl),
    ]
    const preload = () => {
      for (const url of new Set(urls)) {
        const image = new Image()
        image.decoding = "async"
        image.src = url
      }
    }
    const idle =
      window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 1500))
    const start = () => idle(preload)
    if (document.readyState === "complete") start()
    else window.addEventListener("load", start, { once: true })
    return () => window.removeEventListener("load", start)
  }, [])
}

export default function App() {
  usePreloadImages()
  return <RouterProvider router={router} />
}
