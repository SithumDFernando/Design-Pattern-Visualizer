// filepath: hooks/usePatternStepper.ts

'use client';

import { useState, useCallback } from 'react';
import type { Step } from '@/lib/patterns/types';

interface UsePatternStepperResult {
  currentStep: number;
  total: number;
  canNext: boolean;
  canPrev: boolean;
  next: () => void;
  prev: () => void;
  goToStep: (step: number) => void;
}

export function usePatternStepper(steps: Step[]): UsePatternStepperResult {
  const [currentStep, setCurrentStep] = useState(0);
  const total = steps.length;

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

  return {
    currentStep,
    total,
    canNext,
    canPrev,
    next,
    prev,
    goToStep,
  };
}