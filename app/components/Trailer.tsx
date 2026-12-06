// Plays a trailer hosted on the site (/videos/...mp4). A YouTube link also
// works, but note that YouTube won't play age-restricted videos embedded on
// other sites, so self-hosted files are the reliable option for these trailers.
function youTubeId(url: string) {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  return m ? m[1] : null;
}

export default function Trailer({ src, poster, title }: { src: string; poster?: string; title: string }) {
  const yt = youTubeId(src);
  return (
    <div className="trailer">
      {yt ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${yt}`}
          title={title}
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <video controls playsInline preload="none" poster={poster} aria-label={title}>
          <source src={src} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
