import mascotUrl from "../../assets/mascot.svg";
import sketchUrl from "../../assets/sketch.svg";
import smartphoneUrl from "../../assets/smartphone.svg";

/** Decorative background illustrations matching the Figma mockups. */
export default function DecorativeBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <img
        src={mascotUrl}
        alt=""
        className="absolute left-6 top-8 hidden w-44 opacity-90 md:block lg:left-16 lg:w-56"
      />
      <img
        src={sketchUrl}
        alt=""
        className="absolute bottom-0 left-6 hidden w-56 opacity-90 md:block lg:left-16 lg:w-72"
      />
      <img
        src={smartphoneUrl}
        alt=""
        className="absolute -right-8 top-10 hidden w-64 opacity-95 md:block lg:right-0 lg:w-80"
      />
    </div>
  );
}
