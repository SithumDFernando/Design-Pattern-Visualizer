// filepath: hooks/usePatternStepper.ts

'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import type { Step } from '@/lib/patterns/types';

interface UsePatternStepperResult {
  currentStep: number;
  total: number;
  canNext: boolean;
  canPrev: boolean;
  isPlaying: boolean;
  playbackSpeed: number;
  next: () => void;
  prev: () => void;
  goToStep: (step: number) => void;
  play: () => void;
  pause: () => void;
  stop: () => void;
  skipToStart: () => void;
  skipToEnd: () => void;
  setPlaybackSpeed: (ms: number) => void;
}

export function usePatternStepper(steps: Step[]): UsePatternStepperResult {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeedState] = useState(2000);
  const total = steps.length;
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const canNext = currentStep < total - 1;
  const canPrev = currentStep > 0;

  const next = useCallback(() => {
    setCurrentStep((prev) => Math.min(prev + 1, total - 1));
  }, [total]);

  const prev = useCallback(() => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  }, []);

  const goToStep = useCallback((step: number) => {
    setCurrentStep(Math.max(0, Math.min(step, total - 1)));
  }, [total]);

  const skipToStart = useCallback(() => {
    setCurrentStep(0);
    setIsPlaying(false);
  }, []);

  const skipToEnd = useCallback(() => {
    setCurrentStep(total - 1);
    setIsPlaying(false);
  }, [total]);

  const play = useCallback(() => {
    // If at the end, restart from beginning
    setCurrentStep((prev) => {
      if (prev >= total - 1) return 0;
      return prev;
    });
    setIsPlaying(true);
  }, [total]);

  const pause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const stop = useCallback(() => {
    setIsPlaying(false);
    setCurrentStep(0);
  }, []);

  const setPlaybackSpeed = useCallback((ms: number) => {
    setPlaybackSpeedState(ms);
  }, []);

  // Auto-play effect
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= total - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, playbackSpeed);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isPlaying, playbackSpeed, total]);

  return {
    currentStep,
    total,
    canNext,
    canPrev,
    isPlaying,
    playbackSpeed,
    next,
    prev,
    goToStep,
    play,
    pause,
    stop,
    skipToStart,
    skipToEnd,
    setPlaybackSpeed,
  };
}