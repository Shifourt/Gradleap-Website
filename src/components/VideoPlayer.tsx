interface Props {
  videoUrl: string;
}

const getEmbedUrl = (url: string) => {
  // YouTube normal link
  if (url.includes("youtube.com/watch")) {
    const videoId = new URL(url).searchParams.get("v");
    return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`;
  }

  // YouTube short link
  if (url.includes("youtu.be")) {
    const videoId = url.split("/").pop();
    return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`;
  }

  // Fallback (direct video or embed URL)
  return url;
};

const VideoPlayer = ({ videoUrl }: Props) => {
  const embedUrl = getEmbedUrl(videoUrl);

  return (
    <iframe
      className="w-full h-full rounded-lg"
      src={embedUrl}
      title="Course Video"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  );
};

export default VideoPlayer;
