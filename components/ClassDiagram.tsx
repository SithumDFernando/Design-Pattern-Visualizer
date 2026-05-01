// filepath: components/ClassDiagram.tsx

'use client';

import type { ClassNode, ClassEdge } from '@/lib/patterns/types';

interface ClassDiagramProps {
  nodes: ClassNode[];
  edges: ClassEdge[];
  activeNodeIds?: string[];
  onNodeClick?: (node: ClassNode) => void;
}

// ── Helper types for edge routing ──

type Port = 'top' | 'bottom' | 'left' | 'right';

interface PortPoint {
  x: number;
  y: number;
}

// ── Smart port selection ──

function getNodeCenter(node: ClassNode): { cx: number; cy: number } {
  const w = node.width || 160;
  const h = node.height || 100;
  return { cx: node.x + w / 2, cy: node.y + h / 2 };
}

function getPortPoint(node: ClassNode, port: Port): PortPoint {
  const w = node.width || 160;
  const h = node.height || 100;
  switch (port) {
    case 'top':
      return { x: node.x + w / 2, y: node.y };
    case 'bottom':
      return { x: node.x + w / 2, y: node.y + h };
    case 'left':
      return { x: node.x, y: node.y + h / 2 };
    case 'right':
      return { x: node.x + w, y: node.y + h / 2 };
  }
}

/**
 * Determine the best exit/entry ports for an edge based on relative node positions.
 * Uses dominant axis (vertical vs horizontal distance) to pick top/bottom or left/right.
 */
function selectPorts(
  from: ClassNode,
  to: ClassNode
): { fromPort: Port; toPort: Port } {
  const fc = getNodeCenter(from);
  const tc = getNodeCenter(to);

  const dx = tc.cx - fc.cx;
  const dy = tc.cy - fc.cy;

  // For predominantly vertical relationships
  if (Math.abs(dy) > Math.abs(dx) * 0.5) {
    if (dy > 0) {
      return { fromPort: 'bottom', toPort: 'top' };
    } else {
      return { fromPort: 'top', toPort: 'bottom' };
    }
  }

  // For predominantly horizontal relationships
  if (dx > 0) {
    return { fromPort: 'right', toPort: 'left' };
  } else {
    return { fromPort: 'left', toPort: 'right' };
  }
}

/**
 * Offset a port's attachment point slightly when multiple edges share the same port on a node.
 */
function applyPortOffset(
  point: PortPoint,
  port: Port,
  offset: number
): PortPoint {
  switch (port) {
    case 'top':
    case 'bottom':
      return { x: point.x + offset, y: point.y };
    case 'left':
    case 'right':
      return { x: point.x, y: point.y + offset };
  }
}

// ── Pre-compute port usage to offset overlapping connections ──

function buildPortOffsets(
  edges: ClassEdge[],
  nodes: ClassNode[]
): Map<string, { fromOffset: number; toOffset: number }> {
  // Count how many edges use the same port on the same node
  const portUsage = new Map<string, number>();
  const edgePortMap = new Map<
    string,
    { fromPort: Port; toPort: Port; fromNode: ClassNode; toNode: ClassNode }
  >();

  for (const edge of edges) {
    const fromNode = nodes.find((n) => n.id === edge.from);
    const toNode = nodes.find((n) => n.id === edge.to);
    if (!fromNode || !toNode) continue;
    if (edge.from === edge.to) continue; // self-refs handled separately

    const { fromPort, toPort } = selectPorts(fromNode, toNode);
    edgePortMap.set(edge.id, { fromPort, toPort, fromNode, toNode });

    const fromKey = `${edge.from}-${fromPort}`;
    const toKey = `${edge.to}-${toPort}`;
    portUsage.set(fromKey, (portUsage.get(fromKey) || 0) + 1);
    portUsage.set(toKey, (portUsage.get(toKey) || 0) + 1);
  }

  // Assign sequential offsets for edges sharing the same port
  const portCounters = new Map<string, number>();
  const result = new Map<string, { fromOffset: number; toOffset: number }>();

  for (const edge of edges) {
    const info = edgePortMap.get(edge.id);
    if (!info) {
      result.set(edge.id, { fromOffset: 0, toOffset: 0 });
      continue;
    }

    const fromKey = `${edge.from}-${info.fromPort}`;
    const toKey = `${edge.to}-${info.toPort}`;

    const fromTotal = portUsage.get(fromKey) || 1;
    const toTotal = portUsage.get(toKey) || 1;

    const fromIdx = portCounters.get(fromKey) || 0;
    const toIdx = portCounters.get(toKey) || 0;

    portCounters.set(fromKey, fromIdx + 1);
    portCounters.set(toKey, toIdx + 1);

    const spacing = 18;
    const fromOffset = (fromIdx - (fromTotal - 1) / 2) * spacing;
    const toOffset = (toIdx - (toTotal - 1) / 2) * spacing;

    result.set(edge.id, { fromOffset, toOffset });
  }

  return result;
}

// ── Component ──

export function ClassDiagram({
  nodes,
  edges,
  activeNodeIds = [],
  onNodeClick,
}: ClassDiagramProps) {
  // Calculate SVG dimensions based on nodes
  const maxX = Math.max(...nodes.map((n) => n.x + (n.width || 160)));
  const maxY = Math.max(...nodes.map((n) => n.y + (n.height || 100)));
  const width = maxX + 60;
  const height = maxY + 40;

  const portOffsets = buildPortOffsets(edges, nodes);

  const getNodeStyle = (node: ClassNode) => {
    const isActive = activeNodeIds.includes(node.id);
    const baseStyle = {
      fill: '#1a1d27',
      stroke: isActive ? '#00d9b8' : '#2a2d3e',
      strokeWidth: isActive ? 2 : 1,
    };
    const headerFill = isActive ? '#2a2d3e' : '#222536';
    return { baseStyle, headerFill, isActive };
  };

  const renderEdge = (edge: ClassEdge) => {
    const fromNode = nodes.find((n) => n.id === edge.from);
    const toNode = nodes.find((n) => n.id === edge.to);
    if (!fromNode || !toNode) return null;

    // ── Self-referencing edge (loop) ──
    if (edge.from === edge.to) {
      const nw = fromNode.width || 160;
      const x = fromNode.x + nw;
      const y = fromNode.y + 20;
      const loopW = 40;
      const loopH = 30;
      const pathD = `M ${x} ${y} C ${x + loopW} ${y - loopH}, ${x + loopW} ${y + loopH + 20}, ${x} ${y + 40}`;

      return (
        <g key={edge.id}>
          <path
            d={pathD}
            fill="none"
            stroke="#6b7280"
            strokeWidth={1.5}
            markerEnd="url(#arrow)"
          />
          {edge.label && (
            <>
              <rect
                x={x + loopW - 10}
                y={y + 4}
                width={Math.max(edge.label.length * 6.5 + 12, 60)}
                height={18}
                rx={4}
                fill="#1a1d27"
                fillOpacity={0.9}
              />
              <text
                x={x + loopW + Math.max(edge.label.length * 6.5 + 12, 60) / 2 - 10}
                y={y + 16}
                fill="#8892a4"
                fontSize={10}
                textAnchor="middle"
                fontFamily="var(--font-mono), monospace"
              >
                {edge.label}
              </text>
            </>
          )}
        </g>
      );
    }

    // ── Normal edge ──
    const { fromPort, toPort } = selectPorts(fromNode, toNode);
    const offsets = portOffsets.get(edge.id) || {
      fromOffset: 0,
      toOffset: 0,
    };
    const fromPt = applyPortOffset(
      getPortPoint(fromNode, fromPort),
      fromPort,
      offsets.fromOffset
    );
    const toPt = applyPortOffset(
      getPortPoint(toNode, toPort),
      toPort,
      offsets.toOffset
    );

    // Determine line style based on edge type
    let markerEnd = 'url(#arrow)';
    let strokeColor = '#6b7280';
    let dashArray: string | undefined;

    switch (edge.type) {
      case 'extends':
        markerEnd = 'url(#extends)';
        strokeColor = '#8892a4';
        break;
      case 'implements':
        markerEnd = 'url(#implements)';
        strokeColor = '#7c8494';
        dashArray = '6,3';
        break;
      case 'uses':
        markerEnd = 'url(#uses)';
        strokeColor = '#8892a4';
        dashArray = '4,3';
        break;
      case 'creates':
        markerEnd = 'url(#creates)';
        strokeColor = '#7c8494';
        dashArray = '4,3';
        break;
      case 'association':
      default:
        strokeColor = '#6b7280';
        break;
    }

    // Build path: straight line or gentle curve
    let pathD: string;
    const isVertical =
      fromPort === 'top' ||
      fromPort === 'bottom';

    if (isVertical) {
      // Use a smooth vertical curve
      const midY = (fromPt.y + toPt.y) / 2;
      pathD = `M ${fromPt.x} ${fromPt.y} C ${fromPt.x} ${midY}, ${toPt.x} ${midY}, ${toPt.x} ${toPt.y}`;
    } else {
      // Use a smooth horizontal curve
      const midX = (fromPt.x + toPt.x) / 2;
      pathD = `M ${fromPt.x} ${fromPt.y} C ${midX} ${fromPt.y}, ${midX} ${toPt.y}, ${toPt.x} ${toPt.y}`;
    }

    // Label positioning: offset perpendicular to the line
    const labelX = (fromPt.x + toPt.x) / 2;
    const labelY = (fromPt.y + toPt.y) / 2;
    const labelOffsetX = isVertical ? 10 : 0;
    const labelOffsetY = isVertical ? 0 : -12;

    return (
      <g key={edge.id}>
        <path
          d={pathD}
          fill="none"
          stroke={strokeColor}
          strokeWidth={1.5}
          strokeDasharray={dashArray}
          markerEnd={markerEnd}
        />
        {edge.label && (
          <>
            {/* Label background for readability */}
            <rect
              x={labelX + labelOffsetX - (edge.label.length * 3.2 + 6)}
              y={labelY + labelOffsetY - 10}
              width={edge.label.length * 6.4 + 12}
              height={16}
              rx={3}
              fill="#1a1d27"
              fillOpacity={0.85}
            />
            <text
              x={labelX + labelOffsetX}
              y={labelY + labelOffsetY}
              fill="#8892a4"
              fontSize={10}
              textAnchor="middle"
              fontFamily="var(--font-mono), monospace"
            >
              {edge.label}
            </text>
          </>
        )}
      </g>
    );
  };

  const renderNode = (node: ClassNode) => {
    const { baseStyle, headerFill, isActive } = getNodeStyle(node);
    const nodeWidth = node.width || 160;
    const nodeHeight = node.height || 100;
    const roleLabel = node.role.charAt(0).toUpperCase() + node.role.slice(1);

    return (
      <g
        key={node.id}
        onClick={() => onNodeClick?.(node)}
        style={{ cursor: onNodeClick ? 'pointer' : 'default' }}
        className={onNodeClick ? 'hover:opacity-90' : ''}
      >
        {/* Node background */}
        <rect
          x={node.x}
          y={node.y}
          width={nodeWidth}
          height={nodeHeight}
          rx={6}
          ry={6}
          fill={baseStyle.fill}
          stroke={baseStyle.stroke}
          strokeWidth={baseStyle.strokeWidth}
          filter={isActive ? 'url(#glow)' : undefined}
        />
        {/* Header (class name + role) */}
        <rect
          x={node.x}
          y={node.y}
          width={nodeWidth}
          height={28}
          rx={6}
          ry={6}
          fill={headerFill}
        />
        {/* Cover top corners to square off bottom of header */}
        <rect
          x={node.x}
          y={node.y + 20}
          width={nodeWidth}
          height={8}
          fill={headerFill}
        />
        {/* Role stereotype */}
        <text
          x={node.x + nodeWidth / 2}
          y={node.y + 12}
          fill="#8892a4"
          fontSize={9}
          textAnchor="middle"
          fontFamily="monospace"
        >
          «{roleLabel}»
        </text>
        {/* Class name */}
        <text
          x={node.x + nodeWidth / 2}
          y={node.y + 24}
          fill="#e2e8f0"
          fontSize={13}
          textAnchor="middle"
          fontFamily="monospace"
          fontWeight={600}
        >
          {node.label}
        </text>
        {/* Divider */}
        <line
          x1={node.x + 8}
          y1={node.y + 32}
          x2={node.x + nodeWidth - 8}
          y2={node.y + 32}
          stroke="#2a2d3e"
          strokeWidth={1}
        />
        {/* Methods */}
        {node.methods.map((method, idx) => (
          <text
            key={idx}
            x={node.x + 12}
            y={node.y + 46 + idx * 16}
            fill="#a0a8b8"
            fontSize={11}
            fontFamily="monospace"
          >
            {method}
          </text>
        ))}
        {/* Fields (if any) */}
        {node.fields?.map((field, idx) => (
          <text
            key={`field-${idx}`}
            x={node.x + 12}
            y={node.y + 46 + (node.methods.length + idx) * 16}
            fill="#6b7280"
            fontSize={10}
            fontFamily="monospace"
          >
            {field}
          </text>
        ))}
      </g>
    );
  };

  return (
    <svg
      width="100%"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMin meet"
      className="overflow-visible"
      style={{ minWidth: width }}
      role="img"
      aria-label="Class Diagram"
    >
      <defs>
        {/* Arrow marker — filled, visible */}
        <marker
          id="arrow"
          markerWidth={10}
          markerHeight={10}
          refX={9}
          refY={3}
          orient="auto"
          markerUnits="strokeWidth"
        >
          <path d="M0,0 L0,6 L9,3 z" fill="#6b7280" />
        </marker>
        {/* Extends marker (hollow triangle) */}
        <marker
          id="extends"
          markerWidth={12}
          markerHeight={12}
          refX={10}
          refY={6}
          orient="auto"
        >
          <path
            d="M0,0 L0,12 L12,6 z"
            fill="#1a1d27"
            stroke="#8892a4"
            strokeWidth={1.5}
          />
        </marker>
        {/* Uses marker (open arrowhead) */}
        <marker
          id="uses"
          markerWidth={10}
          markerHeight={10}
          refX={8}
          refY={3}
          orient="auto"
        >
          <path d="M0,0 L8,3 L0,6" fill="none" stroke="#8892a4" strokeWidth={1.5} />
        </marker>
        {/* Implements marker (hollow triangle, used with dashed line) */}
        <marker
          id="implements"
          markerWidth={12}
          markerHeight={12}
          refX={10}
          refY={6}
          orient="auto"
        >
          <path
            d="M0,0 L0,12 L12,6 z"
            fill="#1a1d27"
            stroke="#7c8494"
            strokeWidth={1.5}
          />
        </marker>
        {/* Creates marker (open arrowhead, used with dashed line) */}
        <marker
          id="creates"
          markerWidth={10}
          markerHeight={10}
          refX={8}
          refY={3}
          orient="auto"
        >
          <path d="M0,0 L8,3 L0,6" fill="none" stroke="#7c8494" strokeWidth={1.5} />
        </marker>
        {/* Glow filter for active nodes */}
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={4} result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Render edges first (behind nodes) */}
      {edges.map(renderEdge)}
      {/* Render nodes */}
      {nodes.map(renderNode)}
    </svg>
  );
}