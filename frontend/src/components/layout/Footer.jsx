import facebookIcon from "../../assets/facebook.svg";
import instagramIcon from "../../assets/instagram.svg";
import twitchIcon from "../../assets/twitch.svg";
import youtubeIcon from "../../assets/youtube.svg";
import Container from "../ui/Container";

const SOCIAL_LINKS = [
  { name: "Facebook", href: "https://www.facebook.com/LsacBucuresti/", icon: facebookIcon },
  { name: "Instagram", href: "https://www.instagram.com/lsacbucuresti/", icon: instagramIcon },
  { name: "Twitch", href: "https://www.twitch.tv/lsac_bucuresti", icon: twitchIcon },
  { name: "YouTube", href: "https://www.youtube.com/user/LSACBucuresti", icon: youtubeIcon },
];

export default function Footer() {
  return (
    <footer className="mt-auto">
      <Container className="rounded-b-none rounded-t-3xl px-6 py-6 text-white md:px-10">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-semibold">Contact</h3>
            <p className="text-sm text-white/80">contact@vlog-it.example</p>
          </div>

          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.name}
                className="rounded-lg p-2 transition-colors hover:bg-white/10"
              >
                <img src={item.icon} alt={item.name} className="h-6 w-6 brightness-0 invert" />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
