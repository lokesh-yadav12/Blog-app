"use client";

import { Button } from "@/components/ui/button";
import { Bookmark, BookmarkCheck, Share2, ThumbsUp, Copy, Check } from "lucide-react";
import React, { useOptimistic, useTransition, useState, useEffect } from "react";

import type { Like } from "@prisma/client";
import { toggleLike } from "@/actions/like-toggle";

type LikeButtonProps = {
  articleId: string;
  likes: Like[];
  isLiked: boolean;
};

// Helper functions for localStorage
const getSavedArticles = (): string[] => {
  if (typeof window === 'undefined') return [];
  try {
    const saved = localStorage.getItem('savedArticles');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const saveArticle = (articleId: string): void => {
  if (typeof window === 'undefined') return;
  try {
    const saved = getSavedArticles();
    if (!saved.includes(articleId)) {
      saved.push(articleId);
      localStorage.setItem('savedArticles', JSON.stringify(saved));
    }
  } catch (error) {
    console.error('Failed to save article:', error);
  }
};

const unsaveArticle = (articleId: string): void => {
  if (typeof window === 'undefined') return;
  try {
    const saved = getSavedArticles();
    const filtered = saved.filter(id => id !== articleId);
    localStorage.setItem('savedArticles', JSON.stringify(filtered));
  } catch (error) {
    console.error('Failed to unsave article:', error);
  }
};

const LikeButton: React.FC<LikeButtonProps> = ({
  articleId,
  likes,
  isLiked,
}) => {
  const [optimisticLikes, setOptimisticLikes] = useOptimistic(likes.length);
  const [isPending, startTransition] = useTransition();
  const [isSaved, setIsSaved] = useState(false);
  const [showCopied, setShowCopied] = useState(false);
  const [showSaveError, setShowSaveError] = useState(false);
  const [showShareError, setShowShareError] = useState(false);

  // Check if article is saved on component mount
  useEffect(() => {
    const savedArticles = getSavedArticles();
    setIsSaved(savedArticles.includes(articleId));
  }, [articleId]);

  const handleLike = async () => {
    startTransition(async () => {
      setOptimisticLikes(isLiked ? optimisticLikes - 1 : optimisticLikes + 1);
      try {
        await toggleLike(articleId);
      } catch (error) {
        // Revert optimistic update on error
        setOptimisticLikes(isLiked ? optimisticLikes : optimisticLikes - 1);
        console.error('Failed to toggle like:', error instanceof Error ? error.message : 'Unknown error');
      }
    });
  };

  const handleSave = () => {
    try {
      if (isSaved) {
        unsaveArticle(articleId);
        setIsSaved(false);
      } else {
        saveArticle(articleId);
        setIsSaved(true);
      }
      setShowSaveError(false);
    } catch (error) {
      setShowSaveError(true);
      setTimeout(() => setShowSaveError(false), 3000);
      console.error('Failed to save article:', error);
    }
  };

  const handleShare = async () => {
    const url = window.location.href;

    try {
      // Try Web Share API first
      if (navigator.share) {
        try {
          await navigator.share({
            title: document.title,
            url: url,
          });
          return;
        } catch (error) {
          // Fall back to clipboard if share is cancelled or fails
          if (error instanceof Error && error.name === 'AbortError') {
            return; // User cancelled, don't show error
          }
        }
      }

      // Fallback to clipboard
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        setShowCopied(true);
        setTimeout(() => setShowCopied(false), 2000);
        setShowShareError(false);
      } else {
        // Final fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = url;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        setShowCopied(true);
        setTimeout(() => setShowCopied(false), 2000);
        setShowShareError(false);
      }
    } catch (error) {
      setShowShareError(true);
      setTimeout(() => setShowShareError(false), 3000);
      console.error('Failed to share:', error);
    }
  };

  return (
    <div className="mb-8 sm:mb-12 border-t pt-6 sm:pt-8">
      <div className="flex flex-wrap gap-2 sm:gap-4">
        <form action={handleLike}>
          <Button
            type="button"
            variant="ghost"
            className="gap-2 text-sm sm:text-base"
            onClick={handleLike}
            disabled={isPending}
          >
            <ThumbsUp className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="hidden sm:inline">Like</span>
            <span>{optimisticLikes}</span>
          </Button>
        </form>

        <Button
          variant="ghost"
          className="gap-2 text-sm sm:text-base"
          onClick={handleSave}
        >
          {isSaved ? (
            <BookmarkCheck className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
          ) : (
            <Bookmark className="h-4 w-4 sm:h-5 sm:w-5" />
          )}
          <span className="hidden sm:inline">{isSaved ? 'Saved' : 'Save'}</span>
        </Button>

        <Button
          variant="ghost"
          className="gap-2 text-sm sm:text-base"
          onClick={handleShare}
        >
          {showCopied ? (
            <Check className="h-4 w-4 sm:h-5 sm:w-5 text-green-600" />
          ) : (
            <Share2 className="h-4 w-4 sm:h-5 sm:w-5" />
          )}
          <span className="hidden sm:inline">
            {showCopied ? 'Copied!' : 'Share'}
          </span>
        </Button>
      </div>

      {/* Error Messages */}
      {showSaveError && (
        <div className="mt-2 text-sm text-red-600 bg-red-50 px-3 py-2 rounded-md">
          Failed to save article. Please try again.
        </div>
      )}
      {showShareError && (
        <div className="mt-2 text-sm text-red-600 bg-red-50 px-3 py-2 rounded-md">
          Failed to share article. Please try again.
        </div>
      )}
    </div>
  );
};

export default LikeButton;
