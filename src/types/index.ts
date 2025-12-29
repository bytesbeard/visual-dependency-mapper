/**
 * Visual Dependency Mapper - Type Definitions
 * 
 * This module exports all core type definitions used throughout
 * the dependency mapping and visualization system.
 * 
 * @packageDocumentation
 */

// Re-export all visualization types
export type {
  Position,
  NodeStyle,
  EdgeStyle,
  ClusterConfig,
  GraphNode,
  GraphEdge,
  GraphCluster,
  ViewportState,
  GraphLayout,
  ForceSimulationConfig,
  GraphRenderOptions,
  GraphInteractionEvent,
  GraphState,
} from './visualization';

// Re-export all vulnerability types
export type {
  VulnerabilitySeverity,
  VulnerabilitySource,
  Vulnerability,
  VulnerabilityScanResult,
  VulnerabilityScanOptions,
  SnykApiResponse,
  NpmAuditResponse,
} from './vulnerability';

// Re-export error types and classes
export {
  DependencyMapperErrorCode,
  DependencyMapperError,
  ParseError,
  NetworkError,
  ValidationError,
  RenderError,
  isRetryableError,
  formatErrorForUser,
} from './errors';

/**
 * Represents a project dependency with metadata
 */
export interface Dependency {
  /** Package name */
  readonly name: string;
  /** Semantic version string */
  readonly version: string;
  /** Whether this is a development dependency */
  readonly isDev: boolean;
  /** Whether this is a peer dependency */
  readonly isPeer: boolean;
  /** Whether this is an optional dependency */
  readonly isOptional: boolean;
  /** Direct dependencies of this package */
  readonly dependencies: ReadonlyArray<string>;
  /** Estimated bundle size in bytes */
  readonly bundleSize?: number;
  /** Path to the package in node_modules */
  readonly resolvedPath?: string;
}

/**
 * Represents the full dependency tree of a project
 */
export interface DependencyTree {
  /** Root package name */
  readonly name: string;
  /** Root package version */
  readonly version: string;
  /** All dependencies indexed by name */
  readonly dependencies: ReadonlyMap<string, Dependency>;
  /** Timestamp when the tree was parsed */
  readonly parsedAt: Date;
  /** Source file path (package.json, package-lock.json, etc.) */
  readonly source: string;
}

/**
 * Configuration for dependency analysis
 */
export interface AnalysisConfig {
  /** Include development dependencies in analysis */
  readonly includeDev: boolean;
  /** Include peer dependencies in analysis */
  readonly includePeer: boolean;
  /** Include optional dependencies in analysis */
  readonly includeOptional: boolean;
  /** Maximum depth to traverse (undefined for unlimited) */
  readonly maxDepth?: number;
  /** Enable vulnerability scanning */
  readonly enableVulnerabilityScan: boolean;
  /** Enable bundle size analysis */
  readonly enableBundleAnalysis: boolean;
}

/**
 * Default analysis configuration
 */
export const DEFAULT_ANALYSIS_CONFIG: AnalysisConfig = {
  includeDev: true,
  includePeer: false,
  includeOptional: false,
  maxDepth: undefined,
  enableVulnerabilityScan: true,
  enableBundleAnalysis: true,
} as const;

/**
 * Export format options
 */
export type ExportFormat = 'svg' | 'png' | 'json' | 'html';

/**
 * Export configuration
 */
export interface ExportOptions {
  /** Output format */
  readonly format: ExportFormat;
  /** Include interactive features (HTML only) */
  readonly interactive?: boolean;
  /** Image scale factor (PNG only) */
  readonly scale?: number;
  /** Include vulnerability data in export */
  readonly includeVulnerabilities?: boolean;
  /** Custom filename (without extension) */
  readonly filename?: string;
}

/**
 * Comparison result between two dependency trees
 */
export interface DependencyComparison {
  /** Dependencies added in the target */
  readonly added: ReadonlyArray<Dependency>;
  /** Dependencies removed from the source */
  readonly removed: ReadonlyArray<Dependency>;
  /** Dependencies with version changes */
  readonly changed: ReadonlyArray<{
    readonly name: string;
    readonly fromVersion: string;
    readonly toVersion: string;
  }>;
  /** Dependencies unchanged between versions */
  readonly unchanged: ReadonlyArray<string>;
}
