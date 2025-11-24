'use client';

import React, { useState } from 'react';

interface ShareButtonProps {
  url: string;
  text?: string;
  className?: string;
}

const ShareButton: React.FC<ShareButtonProps> = ({ 
  url, 
  text = 'Check out Bead - Your Web3 Wingman!',
  className = ''
}) => {
  const [copied, setCopied] = useState(false);
  const [showOptions, setShowOptions] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const shareToWarpcast = () => {
    const warpcastUrl = `https://warpcast.com/~/compose?text=${encodeURIComponent(text)}&embeds[]=${encodeURIComponent(url)}`;
    window.open(warpcastUrl, '_blank');
  };

  const shareToTwitter = () => {
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    window.open(twitterUrl, '_blank');
  };

  return (
    <div className="relative">
      <button
        onClick={() => setShowOptions(!showOptions)}
        className={`flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold transition ${className}`}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
        </svg>
        Share
      </button>

      {showOptions && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setShowOptions(false)}
          />
          
          {/* Options Menu */}
          <div className="absolute right-0 mt-2 w-56 bg-card border border-border rounded-lg shadow-elevated z-50 overflow-hidden">
            <button
              onClick={shareToWarpcast}
              className="w-full px-4 py-3 text-left hover:bg-muted transition flex items-center gap-3"
            >
              <span className="text-2xl">🟣</span>
              <div>
                <p className="text-sm font-semibold text-foreground">Warpcast</p>
                <p className="text-xs text-muted-foreground">Share on Farcaster</p>
              </div>
            </button>

            <button
              onClick={shareToTwitter}
              className="w-full px-4 py-3 text-left hover:bg-muted transition flex items-center gap-3"
            >
              <span className="text-2xl">𝕏</span>
              <div>
                <p className="text-sm font-semibold text-foreground">X (Twitter)</p>
                <p className="text-xs text-muted-foreground">Share on X</p>
              </div>
            </button>

            <button
              onClick={handleCopyLink}
              className="w-full px-4 py-3 text-left hover:bg-muted transition flex items-center gap-3"
            >
              <span className="text-2xl">🔗</span>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {copied ? 'Copied!' : 'Copy Link'}
                </p>
                <p className="text-xs text-muted-foreground">
                  {copied ? 'Link copied to clipboard' : 'Copy to clipboard'}
                </p>
              </div>
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ShareButton;