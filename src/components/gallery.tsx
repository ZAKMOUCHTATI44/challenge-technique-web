"use client";

import { useState } from "react";
import type { Photo } from "@/lib/photos";

type GalleryProps = {
  initialPhotos: Photo[];
  initialLikedIds: string[];
  user: { name: string; initials: string };
};

export function Gallery({ initialPhotos, initialLikedIds, user }: GalleryProps) {
  const [photos, setPhotos] = useState(initialPhotos);
  const [liked, setLiked] = useState(() => new Set(initialLikedIds));
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");
  const [showSaved, setShowSaved] = useState(false);
  const visiblePhotos = showSaved ? photos.filter((photo) => liked.has(photo.id)) : photos;

  async function toggleLike(photoId: string) {
    const response = await fetch("/api/likes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ photoId }),
    });
    if (!response.ok) return;
    const result = (await response.json()) as { liked: boolean };
    setLiked((previous) => {
      const next = new Set(previous);
      if (result.liked) next.add(photoId);
      else next.delete(photoId);
      return next;
    });
  }

  async function loadMore() {
    setLoading(true);
    setNotice("");
    try {
      const response = await fetch(`/api/photos?page=${page + 1}`);
      if (!response.ok) throw new Error("load failed");
      const result = (await response.json()) as { photos: Photo[] };
      setPhotos((previous) => [...previous, ...result.photos]);
      setPage((previous) => previous + 1);
    } catch {
      setNotice("The photos didn’t load. Give it another try.");
    } finally {
      setLoading(false);
    }
  }

  async function signOut() {
    await fetch("/api/auth", { method: "DELETE" });
    window.location.assign("/");
  }

  return (
    <main className="gallery-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Stillroom home"><span className="brand-mark">s.</span><span>stillroom</span></a>
        <nav className="main-nav" aria-label="Main navigation"><button className={!showSaved ? "nav-active" : ""} onClick={() => setShowSaved(false)}>Discover</button><button className={showSaved ? "nav-active" : ""} onClick={() => setShowSaved(true)}>Saved <span className="saved-count">{liked.size}</span></button><a href="#about">About</a></nav>
        <div className="profile"><span className="profile-avatar">{user.initials}</span><span className="profile-name">{user.name}</span><button className="sign-out" onClick={signOut}>Sign out <span>↗</span></button></div>
      </header>
      <section className="gallery-intro" id="discover">
        <p className="eyebrow"><span className="intro-star">✳</span> A COLLECTION FOR CURIOUS EYES</p>
        <div className="intro-row"><div><h1>Find a little <em>inspiration.</em></h1><p className="gallery-subtitle">A quiet collection of images to pause with, dream over, and keep close.</p></div><div className="photo-count"><span>01 — 08</span><span className="count-line" /></div></div>
        <div className="collection-meta"><span>THE OPEN COLLECTION</span><span>PHOTOGRAPHY / EVERYDAY MAGIC</span><span>UPDATED WHENEVER</span></div>
      </section>
      <section className="photo-grid" aria-label={showSaved ? "Saved photos" : "Photo collection"}>
        {visiblePhotos.map((photo, index) => <article className={`photo-card photo-card-${index % 4}`} key={`${photo.id}-${index}`}>
          <div className="photo-frame"><img src={photo.url} alt={photo.alt} loading={index < 4 ? "eager" : "lazy"} /><span className="photo-index">{String(index + 1).padStart(2, "0")}</span><button className={`like-button ${liked.has(photo.id) ? "is-liked" : ""}`} aria-label={liked.has(photo.id) ? "Unlike photo" : "Like photo"} aria-pressed={liked.has(photo.id)} onClick={() => void toggleLike(photo.id)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.7c0 4.3-8.8 10-8.8 10s-8.8-5.7-8.8-10A4.7 4.7 0 0 1 12 6.1a4.7 4.7 0 0 1 8.8 2.6Z" /></svg></button></div>
          <div className="photo-caption"><span className="photo-credit">Photo by <a href={`${photo.authorUrl}${photo.authorUrl.includes("?") ? "&" : "?"}utm_source=stillroom&utm_medium=referral`} target="_blank" rel="noreferrer">{photo.author}</a></span><span className="unsplash-credit">on <a href="https://unsplash.com/?utm_source=stillroom&amp;utm_medium=referral" target="_blank" rel="noreferrer">Unsplash</a></span></div>
        </article>)}
        {showSaved && visiblePhotos.length === 0 && <p className="empty-saved">The photos you save will find a home here.<br /><button onClick={() => setShowSaved(false)}>Back to discover ↗</button></p>}
      </section>
      {notice && <p className="load-notice" role="alert">{notice}</p>}
      {!showSaved && <div className="load-row"><button className="load-button" onClick={() => void loadMore()} disabled={loading}>{loading ? "Finding more…" : "Find more to love"}<span>↓</span></button></div>}
      <footer className="site-footer" id="about"><a className="brand footer-brand" href="/"><span className="brand-mark">s.</span><span>stillroom</span></a><span>MADE FOR THE MOMENTS IN BETWEEN</span><button onClick={signOut}>SEE YOU SOON ↗</button></footer>
    </main>
  );
}
