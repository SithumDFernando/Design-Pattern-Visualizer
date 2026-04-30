// filepath: components/SequenceDiagram.tsx

'use client';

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
  const actorWidth = 120;
  const actorGap = 60;
  const totalWidth = actors.length * actorWidth + (actors.length - 1) * actorGap;
  const headerHeight = 50;
  const stepHeight = 80;
  const totalHeight = headerHeight + steps.length * stepHeight + 40;

  const getActorX = (index: number) => {
    return 40 + index * (actorWidth + actorGap);
  };

  const getStepY = (index: number) => {
    return headerHeight + index * stepHeight;
  };

  const renderArrow = (step: Step, stepIndex: number) => {
    const fromActor = actors.find((a) => a.id === step.from);
    const toActor = actors.find((a) => a.id === step.to);
    if (!fromActor || !toActor) return null;

    const fromIdx = actors.findIndex((a) => a.id === step.from);
    const toIdx = actors.findIndex((a) => a.id === step.to);
    const fromX = getActorX(fromIdx) + actorWidth / 2;
    const toX = getActorX(toIdx) + actorWidth / 2;
    const y = getStepY(stepIndex) + 20;

    const isActive = stepIndex === currentStep;
    const isPast = stepIndex < currentStep;
    const isFuture = stepIndex > currentStep;

    let strokeColor = '#2a2d3e';
    let strokeWidth = 1.5;
    let opacity = 1;

    if (isActive) {
      strokeColor = '#00d9b8';
      strokeWidth = 2;
    } else if (isPast) {
      strokeColor = '#4a4f5e';
      strokeWidth = 1.5;
      opacity = 0.7;
    } else {
      strokeColor = '#2a2d3e';
      strokeWidth = 1;
      opacity = 0.3;
    }

    // Determine arrow direction
    const startX = fromX;
    const endX = toX;
    const direction = fromIdx < toIdx ? 1 : -1;

    // Create curved path for the arrow
    const midX = (startX + endX) / 2;
    let pathD: string;

    if (fromIdx === toIdx) {
      // Self-referencing arrow (loop back)
      const loopX = startX + 30;
      pathD = `M ${startX} ${y - 10} 
                C ${startX - 20} ${y - 30}, ${loopX + 40} ${y - 30}, ${startX} ${y + 10}`;
    } else {
      pathD = `M ${startX} ${y} L ${endX} ${y}`;
    }

    return (
      <g key={step.id} style={{ opacity }}>
        {/* Arrow line */}
        <path
          d={pathD}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          markerEnd={fromIdx !== toIdx ? 'url(#seq-arrow)' : undefined}
          markerStart={fromIdx > toIdx && fromIdx !== toIdx ? 'url(#seq-arrow-start)' : undefined}
        />
        {/* Message label */}
        <rect
          x={midX - 60}
          y={y - 10}
          width={120}
          height={20}
          rx={4}
          fill={isActive ? '#1a2d28' : '#1a1d27'}
          stroke={isActive ? '#00d9b8' : '#2a2d3e'}
          strokeWidth={1}
        />
        <text
          x={midX}
          y={y + 4}
          fill={isActive ? '#00d9b8' : '#e2e8f0'}
          fontSize={11}
          textAnchor="middle"
          fontFamily="monospace"
        >
          {step.message}
        </text>
        {/* Explanation below */}
        <text
          x={midX}
          y={y + 35}
          fill="#8892a4"
          fontSize={10}
          textAnchor="middle"
        >
          {step.explanation}
        </text>
      </g>
    );
  };

  return (
    <svg
      width={totalWidth + 80}
      height={totalHeight}
      viewBox={`0 0 ${totalWidth + 80} ${totalHeight}`}
      className="overflow-visible"
    >
      <defs>
        <marker
          id="seq-arrow"
          markerWidth={8}
          markerHeight={8}
          refX={7}
          refY={3}
          orient="auto"
        >
          <path d="M0,0 L0,6 L8,3 z" fill="#2a2d3e" />
        </marker>
        <marker
          id="seq-arrow-start"
          markerWidth={8}
          markerHeight={8}
          refX={1}
          refY={3}
          orient="auto"
        >
          <path d="M8,0 L8,6 L0,3 z" fill="#2a2d3e" />
        </marker>
      </defs>

      {/* Actor headers */}
      {actors.map((actor, idx) => {
        const x = getActorX(idx);
        return (
          <g key={actor.id}>
            <rect
              x={x}
              y={10}
              width={actorWidth}
              height={30}
              rx={4}
              fill="#222536"
              stroke="#2a2d3e"
              strokeWidth={1}
            />
            <text
              x={x + actorWidth / 2}
              y={29}
              fill="#e2e8f0"
              fontSize={12}
              textAnchor="middle"
              fontFamily="monospace"
              fontWeight={600}
            >
              {actor.label}
            </text>
            {/* Vertical timeline line */}
            <line
              x1={x + actorWidth / 2}
              y1={40}
              x2={x + actorWidth / 2}
              y2={totalHeight - 10}
              stroke="#2a2d3e"
              strokeWidth={1}
              strokeDasharray="4,4"
            />
          </g>
        );
      })}

      {/* Steps */}
      {steps.map((step, idx) => renderArrow(step, idx))}
    </svg>
  );
}