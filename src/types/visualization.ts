// Visualization types for graph rendering

import { Dependency, VulnerabilitySeverity, PackageIdentifier } from './index';

export interface GraphNode {
  id: string;
  label: string;
  package: PackageIdentifier;
  depth: number;
  x?: number;
  y?: number;
  fx?: number | null; // Fixed x position for pinned nodes
  fy?: number | null; // Fixed y position for pinned nodes
  vx?: number; // Velocity x for simulation
  vy?: number; // Velocity y for simulation
  size: number;
  color: string;
  cluster?: string;
  vulnerabilitySeverity?: VulnerabilitySeverity | null;
  isHighlighted?: boolean;
  isSelected?: boolean;
  isDimmed?: boolean;
  metadata?: Record<string, unknown>;
}

export interface GraphEdge {
  id: string;
  source: string | GraphNode;
  target: string | GraphNode;
  weight: number;
  type: DependencyEdgeType;
  isHighlighted?: boolean;
  isDimmed?: boolean;
  label?: string;
}

export type DependencyEdgeType = 'production' | 'development' | 'peer' | 'optional';

export interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
  metadata?: GraphMetadata;
}

export interface GraphMetadata {
  generatedAt: Date;
  rootPackage: string;
  nodeCount: number;
  edgeCount: number;
  maxDepth: number;
}

export interface ViewportState {
  zoom: number;
  panX: number;
  panY: number;
  minZoom: number;
  maxZoom: number;
}

export interface ClusterConfig {
  enabled: boolean;
  method: 'scope' | 'depth' | 'similarity' | 'manual';
  threshold: number;
  collapsedClusters: Set<string>;
}

export interface GraphRenderOptions {
  width: number;
  height: number;
  nodeRadius: number | ((node: GraphNode) => number);
  edgeWidth: number | ((edge: GraphEdge) => number);
  showLabels: boolean;
  labelThreshold: number; // Zoom level below which labels are hidden
  enablePhysics: boolean;
  physicsConfig: PhysicsConfig;
  colorScheme: ColorScheme;
  clustering: ClusterConfig;
}

export interface PhysicsConfig {
  chargeStrength: number;
  linkDistance: number;
  linkStrength: number;
  collisionRadius: number;
  alphaDecay: number;
  velocityDecay: number;
  centerStrength: number;
}

export interface ColorScheme {
  background: string;
  nodeDefault: string;
  nodeSelected: string;
  nodeHighlighted: string;
  nodeDimmed: string;
  edgeDefault: string;
  edgeHighlighted: string;
  edgeDimmed: string;
  severityColors: Record<VulnerabilitySeverity, string>;
  depthColors: string[];
  clusterColors: string[];
}

export interface SelectionState {
  selectedNodes: Set<string>;
  selectedEdges: Set<string>;
  highlightedNodes: Set<string>;
  highlightedEdges: Set<string>;
  hoveredNode: string | null;
  hoveredEdge: string | null;
}

export interface GraphInteractionEvent {
  type: 'click' | 'dblclick' | 'hover' | 'drag' | 'zoom' | 'pan';
  target: 'node' | 'edge' | 'background';
  targetId?: string;
  position: { x: number; y: number };
  originalEvent: MouseEvent | WheelEvent | TouchEvent;
}

export type GraphEventHandler = (event: GraphInteractionEvent) => void;

export interface GraphCallbacks {
  onNodeClick?: GraphEventHandler;
  onNodeDoubleClick?: GraphEventHandler;
  onNodeHover?: GraphEventHandler;
  onNodeDrag?: GraphEventHandler;
  onEdgeClick?: GraphEventHandler;
  onEdgeHover?: GraphEventHandler;
  onBackgroundClick?: GraphEventHandler;
  onZoom?: (viewport: ViewportState) => void;
  onSelectionChange?: (selection: SelectionState) => void;
}

// Helper type for D3 simulation compatibility
export interface SimulationNode extends GraphNode {
  index?: number;
}

export interface SimulationLink extends Omit<GraphEdge, 'source' | 'target'> {
  source: SimulationNode;
  target: SimulationNode;
  index?: number;
}
