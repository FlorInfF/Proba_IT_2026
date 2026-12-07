import logoBigUrl from "../assets/Logo_big.svg";
import mascotUrl from "../assets/mascot.svg";
import sketchUrl from "../assets/sketch.svg";
import smartphoneUrl from "../assets/smartphone.svg";
import Footer from "../components/layout/Footer";
import { useAuth } from "../features/auth/AuthContext";

export default function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-white">
      {/* Top hero section */}
      <section className="relative flex min-h-[340px] items-center justify-center px-4 py-10 md:min-h-[420px]">
        {/* Viewfinder corner brackets */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 hidden rounded-3xl border border-neutral-400/50 md:block"
        />

        {/* Top-left mascot & bottom-left sketch */}
        <img
          src={mascotUrl}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-6 top-6 hidden w-40 select-none md:block lg:left-20 lg:w-52"
        />
        <img
          src={sketchUrl}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-4 hidden w-56 select-none md:block lg:left-12 lg:w-72"
        />

        {/* Center Logo */}
        <div className="relative z-10 flex flex-col items-center">
          <img
            src={logoBigUrl}
            alt="IT VLOGS"
            className="w-52 max-w-full sm:w-64 md:w-72"
          />
        </div>

        {/* Top-right smartphone */}
        <img
          src={smartphoneUrl}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 top-6 hidden w-64 select-none md:block lg:right-0 lg:w-80"
        />
      </section>

      {/* Middle blue welcome banner */}
      <section className="relative z-20 w-full bg-blue-700 px-6 py-6 text-center text-white shadow-md">
        <p className="mx-auto max-w-xl text-xl font-bold leading-snug sm:text-2xl">
          {isAuthenticated
            ? "Ai intrat în cont! Hatz cu vlog"
            : "Bine ai venit la platforma de vloguri a departamentului de IT!"}
        </p>
      </section>

      {/* Bottom mirrored section + Footer */}
      <section className="relative flex flex-1 flex-col justify-end px-4 pt-10 md:min-h-[360px]">
        <img
          src={smartphoneUrl}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-8 hidden w-60 -scale-x-100 select-none md:block lg:left-16 lg:w-72"
        />
        <img
          src={mascotUrl}
          alt=""
          aria-hidden="true"
          className="pointer-events-none mx-auto my-4 w-40 select-none md:my-8 md:w-52"
        />
        <img
          src={sketchUrl}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 hidden w-52 select-none md:block lg:w-64"
        />

        <Footer />
      </section>
    </div>
  );
}
