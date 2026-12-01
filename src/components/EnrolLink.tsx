import { ArrowUpRight } from "lucide-react";
import { TELEGRAM_BOT_URL } from "../offers";

interface EnrolLinkProps {
  offerName: string;
  compact?: boolean;
}

export default function EnrolLink({ offerName, compact = false }: EnrolLinkProps) {
  return (
    <a
      href={TELEGRAM_BOT_URL}
      className={compact ? "enrol-link enrol-link--compact" : "enrol-link"}
      aria-label={"Enrol via Telegram for " + offerName}
      target="_blank"
      rel="noopener noreferrer"
    >
      Enrol via Telegram <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}

export function EnrolChoice({ offerName }: { offerName: string }) {
  return <p className="enrol-choice">In Telegram, choose <strong>{offerName}</strong>.</p>;
}
