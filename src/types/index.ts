/**
 * Core type definitions for the visual dependency mapper
 */

export interface DependencyNode {
  id: string;
  name: string;
  version: string;
  type: DependencyType;
  depth: number;
  bundleSize?: number;
  vulnerabilities?: Vulnerability[];
  children: string[];
  parents: string[];
  metadata?: Record<string, unknown>;
}

export type DependencyType = 'production' | 'development' | 'peer' | 'optional';

export interface DependencyEdge {
  source: string;
  target: string;
  versionRange: string;
  isCircular: boolean;
}

export interface DependencyGraph {
  nodes: Map<string, DependencyNode>;
  edges: DependencyEdge[];
  rootPackage: string;
  metadata: GraphMetadata;
}

export interface GraphMetadata {
  analyzedAt: Date;
  packageManager: 'npm' | 'yarn' | 'pnpm';
  totalNodes: number;
  totalEdges: number;
  maxDepth: number;
}

export interface Vulnerability {
  id: string;
  severity: VulnerabilitySeverity;
  title: string;
  description: string;
  affectedVersions: string;
  patchedVersions?: string;
  url?: string;
  source: 'npm-audit' | 'snyk';
}

export type VulnerabilitySeverity = 'critical' | 'high' | 'medium' | 'low' | 'info';

export interface AnalysisResult {
  graph: DependencyGraph;
  vulnerabilities: VulnerabilitySummary;
  bundleAnalysis: BundleAnalysis;
  conflicts: VersionConflict[];
}

export interface VulnerabilitySummary {
  total: number;
  bySeverity: Record<VulnerabilitySeverity, number>;
  affectedPackages: string[];
}

export interface BundleAnalysis {
  totalSize: number;
  topContributors: PackageSizeInfo[];
}

export interface PackageSizeInfo {
  packageId: string;
  size: number;
  percentage: number;
}

export interface VersionConflict {
  packageName: string;
  versions: string[];
  requestedBy: Map<string, string>;
}

export interface ComparisonResult {
  added: DependencyNode[];
  removed: DependencyNode[];
  updated: VersionChange[];
  vulnerabilityDiff: VulnerabilityDiff;
}

export interface VersionChange {
  packageName: string;
  oldVersion: string;
  newVersion: string;
  changeType: 'major' | 'minor' | 'patch';
}

export interface VulnerabilityDiff {
  newVulnerabilities: Vulnerability[];
  resolvedVulnerabilities: Vulnerability[];
}
