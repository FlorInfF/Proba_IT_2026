import closeIcon from "../../assets/close_icon.svg";
import Container from "./Container";

export default function Modal({ isOpen, onClose, children, maxWidth = "max-w-3xl", bgColor = "blue" }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className={`relative w-full ${maxWidth}`}
        onClick={(e) => e.stopPropagation()}
      >
        <Container bgColor={bgColor} className="relative max-h-[90vh] overflow-y-auto p-6 text-white sm:p-8">
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-lg p-1.5 transition-colors hover:bg-white/15"
          >
            <img src={closeIcon} alt="Close" className="h-5 w-5" />
          </button>
          {children}
        </Container>
      </div>
    </div>
  );
}
