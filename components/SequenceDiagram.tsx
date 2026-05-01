// filepath: components/SequenceDiagram.tsx

'use client';

import { useRef, useEffect } from 'react';
import type { Actor, Step } from '@/lib/patterns/types';

interface SequenceDiagramProps {
  actors: Actor[];
  steps: Step[];
  currentStep: number;
}

export function SequenceDiagram({
  actors,
  steps,
  currentStep,
}: SequenceDiagramProps) {
  const actorWidth = 130;
  const actorGap = 40;
  const sidePadding = 30;
  const totalWidth = sidePadding * 2 + actors.length * actorWidth + (actors.length - 1) * actorGap;
  const headerHeight = 60;
  const stepHeight = 70;
  const totalHeight = headerHeight + steps.length * stepHeight + 40;
  
  const svgRef = useRef<SVGSVGElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const getStepY = (index: number) => {
    return headerHeight + 10 + index * stepHeight;
  };

  useEffect(() => {
    if (!scrollContainerRef.current) return;
    const scrollContainer = scrollContainerRef.current;

    // Small delay to ensure render is complete
    const timer = setTimeout(() => {
      const stepY = getStepY(currentStep);
      // Center the active step vertically in the scroll container
      scrollContainer.scrollTo({
        top: Math.max(0, stepY - scrollContainer.clientHeight / 2 + 50),
        behavior: 'smooth',
      });
    }, 50);

    return () => clearTimeout(timer);
  }, [currentStep]);

  const getActorX = (index: number) => {
    return sidePadding + index * (actorWidth + actorGap);
  };


  // Color the first actor differently (Subject/main role)
  const getActorColor = (index: number) => {
    if (index === 0) return { bg: '#1a2d28', border: '#00d9b8', text: '#00d9b8' };
    return { bg: '#222536', border: '#2a2d3e', text: '#e2e8f0' };
  };

  const renderArrow = (step: Step, stepIndex: number) => {
    const fromIdx = actors.findIndex((a) => a.id === step.from);
    const toIdx = actors.findIndex((a) => a.id === step.to);
    if (fromIdx === -1 || toIdx === -1) return null;

    const fromX = getActorX(fromIdx) + actorWidth / 2;
    const toX = getActorX(toIdx) + actorWidth / 2;
    const y = getStepY(stepIndex) + 25;

    const isActive = stepIndex === currentStep;
    const isPast = stepIndex < currentStep;

    let strokeColor = '#2a2d3e';
    let strokeWidth = 1.5;
    let opacity = 1;
    let textColor = '#e2e8f0';
    let markerColor = '#2a2d3e';

    if (isActive) {
      strokeColor = '#00d9b8';
      strokeWidth = 2;
      textColor = '#00d9b8';
      markerColor = '#00d9b8';
    } else if (isPast) {
      strokeColor = '#4a4f5e';
      strokeWidth = 1.5;
      opacity = 0.6;
      textColor = '#8892a4';
      markerColor = '#4a4f5e';
    } else {
      opacity = 0.25;
      textColor = '#4a5568';
    }

    const midX = (fromX + toX) / 2;
    let pathD: string;
    let labelX = midX;
    let labelY = y - 8;

    if (fromIdx === toIdx) {
      // Self-referencing arrow (loop)
      const loopSize = 25;
      pathD = `M ${fromX} ${y - 8} C ${fromX + loopSize + 20} ${y - loopSize - 8}, ${fromX + loopSize + 20} ${y + loopSize - 8}, ${fromX} ${y + 8}`;
      labelX = fromX + loopSize + 25;
      labelY = y + 2;
    } else {
      pathD = `M ${fromX} ${y} L ${toX} ${y}`;
    }

    // Unique marker ID per step for proper coloring
    const markerId = `seq-arrow-${stepIndex}`;

    return (
      <g key={step.id} style={{ opacity }}>
        {/* Per-step marker with correct color */}
        <defs>
          <marker
            id={markerId}
            markerWidth={8}
            markerHeight={8}
            refX={7}
            refY={3}
            orient="auto"
          >
            <path d="M0,0 L0,6 L8,3 z" fill={markerColor} />
          </marker>
        </defs>

        {/* Arrow line */}
        <path
          d={pathD}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          markerEnd={`url(#${markerId})`}
          style={isActive ? { filter: 'drop-shadow(0 0 4px rgba(0, 217, 184, 0.5))' } : undefined}
        />

        {/* Message label background */}
        <rect
          x={labelX - 65}
          y={labelY - 10}
          width={130}
          height={20}
          rx={4}
          fill={isActive ? '#1a2d28' : '#1a1d27'}
          stroke={isActive ? '#00d9b8' : '#2a2d3e'}
          strokeWidth={isActive ? 1.5 : 0.5}
          style={isActive ? { filter: 'drop-shadow(0 0 6px rgba(0, 217, 184, 0.3))' } : undefined}
        />
        <text
          x={labelX}
          y={labelY + 4}
          fill={textColor}
          fontSize={11}
          textAnchor="middle"
          fontFamily="var(--font-mono), monospace"
          fontWeight={isActive ? 600 : 400}
        >
          {step.message}
        </text>
      </g>
    );
  };

  return (
    <svg
      ref={svgRef}
      width="100%"
      height={totalHeight}
      viewBox={`0 0 ${totalWidth} ${totalHeight}`}
      preserveAspectRatio="xMidYMin meet"
      className="overflow-visible"
      style={{ minWidth: totalWidth }}
      role="img"
      aria-label="Sequence Diagram"
    >
      {/* Actor headers */}
      {actors.map((actor, idx) => {
        const x = getActorX(idx);
        const colors = getActorColor(idx);
        return (
          <g key={actor.id}>
            {/* Actor box */}
            <rect
              x={x}
              y={8}
              width={actorWidth}
              height={42}
              rx={6}
              fill={colors.bg}
              stroke={colors.border}
              strokeWidth={idx === 0 ? 1.5 : 1}
            />
            {/* Role label (small) */}
            {actor.role && (
              <text
                x={x + actorWidth / 2}
                y={23}
                fill="#8892a4"
                fontSize={9}
                textAnchor="middle"
                fontFamily="var(--font-mono), monospace"
              >
                {actor.role}
              </text>
            )}
            {/* Actor name */}
            <text
              x={x + actorWidth / 2}
              y={38}
              fill={colors.text}
              fontSize={12}
              textAnchor="middle"
              fontFamily="var(--font-mono), monospace"
              fontWeight={600}
            >
              {actor.label}
            </text>
            {/* Vertical lifeline */}
            <line
              x1={x + actorWidth / 2}
              y1={52}
              x2={x + actorWidth / 2}
              y2={totalHeight - 10}
              stroke="#2a2d3e"
              strokeWidth={1.5}
              strokeDasharray="6,4"
              strokeOpacity={0.6}
            />
          </g>
        );
      })}

      {/* Steps */}
      {steps.map((step, idx) => renderArrow(step, idx))}
    </svg>
  );
}