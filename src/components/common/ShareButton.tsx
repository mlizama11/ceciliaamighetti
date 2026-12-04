import React, { useState } from 'react';
import { Share2 } from 'lucide-react';
import {
  BlueskyIcon,
  BlueskyShareButton,
  EmailIcon,
  EmailShareButton,
  FacebookIcon,
  FacebookShareButton,
  LinkedinIcon,
  LinkedinShareButton,
  TelegramIcon,
  TelegramShareButton,
  WhatsappIcon,
  WhatsappShareButton
} from 'react-share';

interface ShareButtonProps {
  url: string;
  title: string;
  label: string;
  showLabel?: boolean;
}

export const ShareButton: React.FC<ShareButtonProps> = ({
  url,
  title,
  label,
  showLabel = false
}) => {
  const [isShareMenuOpen, setIsShareMenuOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsShareMenuOpen((isOpen) => !isOpen)}
        className={
          showLabel
            ? 'font-sans-human flex cursor-pointer items-center gap-2 rounded-md border border-[#2C221E]/20 bg-transparent px-6 py-3.5 text-sm font-medium tracking-wide text-[#2C221E] transition-all duration-300 hover:border-[#C86D51] hover:text-[#C86D51] dark:border-white/20 dark:text-[#F5EFEB] dark:hover:text-[#EDB45D]'
            : 'cursor-pointer rounded-full bg-[#EFE9DC]/90 p-2.5 text-[#2C221E] shadow-sm transition-all hover:bg-[#C86D51] hover:text-white dark:bg-[#2C221E]/90 dark:text-[#F5EFEB]'
        }
        title={label}
        aria-label={label}
        aria-expanded={isShareMenuOpen}
        aria-haspopup="true"
      >
        <Share2 className="h-4 w-4" />
        {showLabel && <span>{label}</span>}
      </button>
      {isShareMenuOpen && (
        <div className="absolute top-full right-0 z-30 mt-2 grid w-44 grid-cols-3 gap-3 rounded-xl border border-[#2C221E]/10 bg-[#F7F3EB] p-3 shadow-xl dark:border-white/10 dark:bg-[#201916]">
          <EmailShareButton
            url={url}
            subject={title}
            body={title}
            aria-label="Share by email"
            title="Email"
          >
            <EmailIcon size={32} round />
          </EmailShareButton>
          <FacebookShareButton url={url} aria-label="Share on Facebook">
            <FacebookIcon size={32} round />
          </FacebookShareButton>
          <WhatsappShareButton url={url} title={title} aria-label="Share on WhatsApp">
            <WhatsappIcon size={32} round />
          </WhatsappShareButton>
          <LinkedinShareButton url={url} title={title} aria-label="Share on LinkedIn">
            <LinkedinIcon size={32} round />
          </LinkedinShareButton>
          <BlueskyShareButton url={url} title={title} aria-label="Share on Bluesky">
            <BlueskyIcon size={32} round />
          </BlueskyShareButton>
          <TelegramShareButton url={url} title={title} aria-label="Share on Telegram">
            <TelegramIcon size={32} round />
          </TelegramShareButton>
        </div>
      )}
    </div>
  );
};
