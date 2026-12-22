import Lightbox from "../gallery/Lightbox.jsx";

export default function VideoModal({ video, title, onClose }) {
  return (
    <Lightbox
      items={[{ type: "video", video, title }]}
      active={0}
      setActive={(i) => i === null && onClose()}
    />
  );
}