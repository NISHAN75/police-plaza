// YouTube link, Drive link ba shudhu ID theke video ID ber kore
export function getVideoId(link = "") {
  return (
    link.match(/(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/)([\w-]{11})/)?.[1] ??
    link.match(/drive\.google\.com\/file\/d\/([\w-]+)/)?.[1] ??
    link.match(/^[\w-]{11,}$/)?.[0]
  );
}

export function videoLinks(link) {
  const id = getVideoId(link);
  // YouTube ID 11 character er, Drive ID tar cheye boro
  if (id?.length === 11) {
    return {
      src: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
      video: `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&rel=0`,
    };
  }
  return {
    src: `https://drive.google.com/thumbnail?id=${id}&sz=w1280`,
    video: `https://drive.google.com/file/d/${id}/preview`,
  };
}