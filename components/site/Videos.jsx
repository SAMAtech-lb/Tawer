"use client";
/* Featured videos: YouTube links saved in the dashboard. Each video shows its YouTube thumbnail with a play button;
 * the player itself loads only after a click (youtube-nocookie.com), so the page stays fast and nothing is sent to
 * YouTube before the visitor asks for it. The section is hidden while no valid link is saved. */
import { useState } from "react";
import Rich from "../Rich";
import { useSite } from "./SiteContext";
import { arr, plain, youtubeId } from "@/lib/site-helpers";

function Video({ id, title }) {
  const { t } = useSite();
  const [playing, setPlaying] = useState(false);
  const name = plain(title) || t("video.untitled", "Video");
  return (
    <figure className="video reveal">
      <div className="video__frame">
        {playing
          ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={name}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen" />
          : <button type="button" className="video__play" onClick={() => setPlaying(true)} aria-label={t("video.play", "Play video: {title}", { title: name })}>
              {/* A plain <img>: YouTube's own thumbnail (next/image here is set up for Unsplash photos only) */}
              <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" width={480} height={360} loading="lazy" />
              <span className="video__icon"><i className="ri-play-fill" /></span>
            </button>}
      </div>
      {title ? <figcaption><Rich text={title} /></figcaption> : null}
    </figure>
  );
}

export default function Videos({ videos }) {
  const items = arr(videos.items).map((v) => ({ ...v, id: youtubeId(v?.url) })).filter((v) => v.id);
  if (!items.length) return null;
  return (
    <section className="section section--light" id="videos">
      <div className="container">
        <div className="title reveal">
          <span className="label"><Rich text={videos.label} /></span>
          <h2 className="h2"><Rich text={videos.title} /></h2>
          {videos.text ? <p><Rich text={videos.text} /></p> : null}
        </div>
        <div className={"videos videos--" + Math.min(items.length, 3)}>
          {items.map((v, i) => <Video key={v.id + i} id={v.id} title={v.title} />)}
        </div>
      </div>
    </section>
  );
}
