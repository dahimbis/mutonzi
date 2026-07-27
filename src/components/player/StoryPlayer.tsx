"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import type { SavedStory } from "@/types/story";
import { StoryStage } from "./StoryStage";
import { PlayerControls } from "./PlayerControls";
import { ProgressIndicator } from "./ProgressIndicator";
import { FinalScreen } from "./FinalScreen";
import { getNarrator } from "@/lib/narration/speech";

interface StoryPlayerProps {
  story: SavedStory;
}

const AUTO_ADVANCE_MS = 6000;

export function StoryPlayer({ story }: StoryPlayerProps) {
  const [currentStage, setCurrentStage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(!story.settings.narrationEnabled);
  const [showFinal, setShowFinal] = useState(false);
  const [direction, setDirection] = useState(1);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const totalStages = story.story.totalStages;
  const stages = story.story.stages;

  // Narration
  const speakCurrentStage = useCallback(
    (stageIndex: number) => {
      if (isMuted) return;
      const narrator = getNarrator();
      if (!narrator.isSupported()) return;
      const stage = stages[stageIndex];
      const text =
        story.settings.explanationLevel === "technical"
          ? stage.technicalExplanation
          : stage.shortExplanation;
      narrator.speak(text);
    },
    [isMuted, stages, story.settings.explanationLevel]
  );

  // Auto-advance timer
  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);

    if (isPlaying && !showFinal) {
      timerRef.current = setTimeout(() => {
        if (currentStage < totalStages - 1) {
          setDirection(1);
          setCurrentStage((prev) => prev + 1);
        } else {
          setIsPlaying(false);
          setShowFinal(true);
        }
      }, AUTO_ADVANCE_MS);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isPlaying, currentStage, totalStages, showFinal]);

  // Speak on stage change
  useEffect(() => {
    if (!showFinal) {
      speakCurrentStage(currentStage);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStage, showFinal]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "Right") {
        handleNext();
      } else if (e.key === "ArrowLeft" || e.key === "Left") {
        handlePrevious();
      } else if (e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        if (isPlaying) handlePause();
        else handlePlay();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, currentStage]);

  const handlePlay = () => {
    if (showFinal) {
      handleReplay();
      return;
    }
    setIsPlaying(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
    getNarrator().stop();
  };

  const handlePrevious = () => {
    if (showFinal) {
      setShowFinal(false);
      setCurrentStage(totalStages - 1);
      return;
    }
    if (currentStage > 0) {
      getNarrator().stop();
      setDirection(-1);
      setCurrentStage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentStage < totalStages - 1) {
      getNarrator().stop();
      setDirection(1);
      setCurrentStage((prev) => prev + 1);
    } else if (!showFinal) {
      setIsPlaying(false);
      setShowFinal(true);
    }
  };

  const handleReplay = () => {
    getNarrator().stop();
    setShowFinal(false);
    setDirection(-1);
    setCurrentStage(0);
    setIsPlaying(true);
    setTimeout(() => setDirection(1), 50);
  };

  const handleJump = (index: number) => {
    getNarrator().stop();
    setShowFinal(false);
    setDirection(index > currentStage ? 1 : -1);
    setCurrentStage(index);
  };

  const handleToggleMute = () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    if (newMuted) {
      getNarrator().stop();
    } else {
      speakCurrentStage(currentStage);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: `How a ${story.objectName} is built`,
      text: `Check out this animated construction story of a ${story.objectName}!`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // User cancelled share
      }
    } else {
      await navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  if (showFinal) {
    return (
      <div className="py-8 px-4 sm:px-6">
        <FinalScreen
          story={story.story}
          lastIllustration={story.illustrations[story.illustrations.length - 1]}
          onReplay={handleReplay}
          onShare={handleShare}
        />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col py-6 px-4 sm:px-6">
      {/* Header */}
      <div className="max-w-5xl mx-auto w-full mb-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-foreground">
              {story.objectName}
            </h2>
            <p className="text-sm text-muted">
              Stage {currentStage + 1} of {totalStages}
            </p>
          </div>
          <ProgressIndicator
            currentStage={currentStage}
            totalStages={totalStages}
            onJump={handleJump}
          />
        </div>
      </div>

      {/* Stage content */}
      <div className="flex-1 max-w-5xl mx-auto w-full overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <StoryStage
            key={currentStage}
            stage={stages[currentStage]}
            illustration={story.illustrations[currentStage]}
            explanationLevel={story.settings.explanationLevel}
            direction={direction}
          />
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="max-w-5xl mx-auto w-full mt-6 pt-4 border-t border-border">
        <PlayerControls
          isPlaying={isPlaying}
          isMuted={isMuted}
          currentStage={currentStage}
          totalStages={totalStages}
          onPlay={handlePlay}
          onPause={handlePause}
          onPrevious={handlePrevious}
          onNext={handleNext}
          onReplay={handleReplay}
          onToggleMute={handleToggleMute}
        />
      </div>
    </div>
  );
}
