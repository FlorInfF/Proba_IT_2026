import facebookIcon from "../../assets/facebook.svg";
import instagramIcon from "../../assets/instagram.svg";
import twitchIcon from "../../assets/twitch.svg";
import youtubeIcon from "../../assets/youtube.svg";

// TODO: replace with real Liga social links
const SOCIAL_LINKS = [
  { name: "Instagram", href: "https://www.instagram.com/lsacbucuresti/", icon: instagramIcon },
  { name: "Facebook", href: "https://www.facebook.com/LsacBucuresti/", icon: facebookIcon },
  { name: "YouTube", href: "https://www.youtube.com/user/LSACBucuresti", icon: youtubeIcon },
  { name: "Twitch", href: "https://www.twitch.tv/lsac_bucuresti", icon: twitchIcon },
];

export default function Footer() {
  return (
    <footer className="relative z-10 py-6">
      <div className="flex items-center justify-center gap-6">
        {SOCIAL_LINKS.map((item) => (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.name}
            className="rounded-lg p-2 transition-transform hover:scale-110"
          >
            <img src={item.icon} alt={item.name} className="h-6 w-6" />
          </a>
        ))}
      </div>
    </footer>
  );
}
