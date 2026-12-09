import { Link } from "@/i18n/navigation";

// inspiré de Claude pour faire ce composants
export default function BoutonRetour({ href, texte }: { href: string; texte: string }) {
  return (
    <Link
      href={href}
      className="text-sm text-zinc-400 transition-colors duration-300 hover:text-white hover:underline"
    >
      ← {texte}
    </Link>
  );
}
