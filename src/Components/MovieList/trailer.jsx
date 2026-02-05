
function TrailerModal({ show, trailerUrl, title, onClose }) {
  if (!show || !trailerUrl) return null;

  return (
    <div
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl aspect-video relative"
        onClick={(e) => e.stopPropagation()}
      >
        <iframe
          src={`${trailerUrl}?autoplay=1`}
          title={title}
          className="w-full h-full rounded-xl"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>

        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-white bg-black/50 p-2 rounded-full hover:bg-black/70"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export default TrailerModal;
