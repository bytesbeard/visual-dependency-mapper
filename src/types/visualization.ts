/**
 * Type definitions for graph visualization and rendering
 */

import type { DependencyNode, DependencyEdge, VulnerabilitySeverity } from './index';

export interface GraphVisualizationConfig {
  width: number;
  height: number;
  nodeRadius: number;
  linkDistance: number;
  chargeStrength: number;
  clusteringEnabled: boolean;
  clusterThreshold: number;
}

export interface VisualNode extends DependencyNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  fx?: number | null;
  fy?: number | null;
  color: string;
  radius: number;
  isHighlighted: boolean;
  isSelected: boolean;
  clusterId?: string;
}

export interface VisualEdge extends DependencyEdge {
  sourceNode: VisualNode;
  targetNode: VisualNode;
  color: string;
  width: number;
  opacity: number;
}

export interface ClusterInfo {
  id: string;
  nodes: string[];
  centroid: { x: number; y: number };
  expanded: boolean;
}

export interface ViewportState {
  scale: number;
  translateX: number;
  translateY: number;
}

export interface RenderContext {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  viewport: ViewportState;
  config: GraphVisualizationConfig;
}

export interface InteractionState {
  hoveredNode: string | null;
  selectedNodes: Set<string>;
  draggedNode: string | null;
  isPanning: boolean;
}

export interface ColorScheme {
  production: string;
  development: string;
  peer: string;
  optional: string;
  vulnerabilitySeverity: Record<VulnerabilitySeverity, string>;
  edge: string;
  edgeHighlight: string;
  background: string;
}

export const DEFAULT_COLOR_SCHEME: ColorScheme = {
  production: '#3b82f6',
  development: '#8b5cf6',
  peer: '#f59e0b',
  optional: '#6b7280',
  vulnerabilitySeverity: {
    critical: '#dc2626',
    high: '#ea580c',
    medium: '#f59e0b',
    low: '#3b82f6',
    info: '#6b7280'
  },
  edge: '#d1d5db',
  edgeHighlight: '#1f2937',
  background: '#ffffff'
};

export interface ExportOptions {
  format: 'svg' | 'json' | 'html';
  includeMetadata: boolean;
  includeVulnerabilities: boolean;
  interactive: boolean;
}
