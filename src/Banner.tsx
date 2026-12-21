import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, Images } from "lucide-react";
import retro from "./retro.webp";
import portrait from "./archive/0.webp";
import shades from "./archive/1.webp";
import suit from "./archive/2.jpg";
import hoodie from "./archive/3.webp";
import temple from "./archive/4.webp";
import computer from "./archive/5.webp";

const photos = [
  [computer, "Terry with a computer"],
  [suit, "Early portrait in a suit"],
  [shades, "Backwards cap and sunglasses"],
  [temple, "TempleOS desktop"],
  [hoodie, "Purple hoodie portrait"],
  [portrait, "CRT scanline portrait"],
];
export default function Banner() {
  const viewer = useRef<HTMLDialogElement>(null);
  const [index, select] = useState(0);
  function step(by: number) {
    select((i) => (i + by + photos.length) % photos.length);
  }
  return (
    <>
      <button
        className="banner"
        aria-label="Open Terry A. Davis gallery, six images"
        onClick={() => {
          select(0);
          viewer.current?.showModal();
        }}
      >
        <img
          className="panorama"
          src={retro}
          width="2172"
          height="724"
          alt="Terry A. Davis and TempleOS against a pixel mountain skyline"
        />
        <span className="memory">
          <img src={computer} alt="Terry holding a computer" />
        </span>
        <span className="count">
          <Images size={14} /> 06
        </span>
      </button>
      <dialog
        className="archive"
        ref={viewer}
        aria-label="Terry A. Davis photo gallery"
        onClick={(e) => {
          if (e.target === viewer.current) viewer.current.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        <div>
          <div className="flex items-center justify-between pl-3">
            <strong>Terry A. Davis</strong>
            <button
              aria-label="Close gallery"
              onClick={() => viewer.current?.close()}
            >
              <X size={18} />
            </button>
          </div>
          <img alt={photos[index][1]} src={photos[index][0]} />
          <div className="flex items-center justify-between">
            <button aria-label="Previous image" onClick={() => step(-1)}>
              <ChevronLeft />
            </button>
            <span aria-live="polite">
              0{index + 1} / 06 · {photos[index][1]}
            </span>
            <button aria-label="Next image" onClick={() => step(1)}>
              <ChevronRight />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
