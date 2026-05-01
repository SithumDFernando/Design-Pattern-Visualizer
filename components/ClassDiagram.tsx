// filepath: components/ClassDiagram.tsx

'use client';

import type { ClassNode, ClassEdge } from '@/lib/patterns/types';

interface ClassDiagramProps {
  nodes: ClassNode[];
  edges: ClassEdge[];
  activeNodeIds?: string[];
  onNodeClick?: (node: ClassNode) => void;
}

export function ClassDiagram({
  nodes,
  edges,
  activeNodeIds = [],
  onNodeClick,
}: ClassDiagramProps) {
  // Calculate SVG dimensions based on nodes
  const maxX = Math.max(...nodes.map((n) => n.x + (n.width || 160)));
  const maxY = Math.max(...nodes.map((n) => n.y + (n.height || 100)));
  const width = maxX + 40;
  const height = maxY + 40;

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

    const fromX = fromNode.x + (fromNode.width || 160);
    const fromY = fromNode.y + (fromNode.height || 100) / 2;
    const toX = toNode.x;
    const toY = toNode.y + (toNode.height || 100) / 2;

    // Calculate control points for curved lines
    const midX = (fromX + toX) / 2;
    const controlOffset = Math.min(50, Math.abs(toX - fromX) / 3);

    let pathD = '';
    let markerEnd = 'url(#arrow)';

    switch (edge.type) {
      case 'extends':
        markerEnd = 'url(#extends)';
        pathD = `M ${fromX} ${fromY} Q ${midX} ${fromY} ${toX} ${toY}`;
        break;
      case 'implements':
        markerEnd = 'url(#implements)';
        pathD = `M ${fromX} ${fromY} Q ${midX} ${fromY} ${toX} ${toY}`;
        break;
      case 'uses':
        markerEnd = 'url(#uses)';
        pathD = `M ${fromX} ${fromY} L ${toX} ${toY}`;
        break;
      case 'creates':
        markerEnd = 'url(#creates)';
        pathD = `M ${fromX} ${fromY} L ${toX} ${toY}`;
        break;
      case 'association':
      default:
        pathD = `M ${fromX} ${fromY} L ${toX} ${toY}`;
        break;
    }

    const labelX = (fromX + toX) / 2;
    const labelY = (fromY + toY) / 2 - 10;

    return (
      <g key={edge.id}>
        <path
          d={pathD}
          fill="none"
          stroke={edge.type === 'implements' || edge.type === 'creates' ? '#4a4f5e' : '#2a2d3e'}
          strokeWidth={1.5}
          strokeDasharray={edge.type === 'implements' || edge.type === 'creates' ? '5,3' : undefined}
          markerEnd={markerEnd}
        />
        {edge.label && (
          <text
            x={labelX}
            y={labelY}
            fill="#8892a4"
            fontSize={11}
            textAnchor="middle"
            fontFamily="monospace"
          >
            {edge.label}
          </text>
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
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
      role="img"
      aria-label="Class Diagram"
    >
      <defs>
        {/* Arrow marker */}
        <marker
          id="arrow"
          markerWidth={10}
          markerHeight={10}
          refX={9}
          refY={3}
          orient="auto"
          markerUnits="strokeWidth"
        >
          <path d="M0,0 L0,6 L9,3 z" fill="#2a2d3e" />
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
          <path d="M0,0 L0,12 L12,6 z" fill="none" stroke="#2a2d3e" strokeWidth={1.5} />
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
          <path d="M0,0 L0,6 L8,3 z" fill="none" stroke="#2a2d3e" strokeWidth={1.5} />
        </marker>
        {/* Implements marker (hollow triangle, dashed) */}
        <marker
          id="implements"
          markerWidth={12}
          markerHeight={12}
          refX={10}
          refY={6}
          orient="auto"
        >
          <path d="M0,0 L0,12 L12,6 z" fill="none" stroke="#4a4f5e" strokeWidth={1.5} />
        </marker>
        {/* Creates marker (dashed arrow) */}
        <marker
          id="creates"
          markerWidth={10}
          markerHeight={10}
          refX={8}
          refY={3}
          orient="auto"
        >
          <path d="M0,0 L0,6 L8,3 z" fill="none" stroke="#4a4f5e" strokeWidth={1.5} />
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