// Core dependency types
export interface DependencyNode {
  id: string;
  name: string;
  version: string;
  dependencies: string[];
  devDependencies: string[];
  peerDependencies: string[];
  optionalDependencies: string[];
  depth: number;
  isDevDependency: boolean;
  isPeerDependency: boolean;
  isOptionalDependency: boolean;
  bundleSize?: BundleSizeInfo;
  metadata?: PackageMetadata;
}

export interface DependencyEdge {
  source: string;
  target: string;
  type: 'dependency' | 'devDependency' | 'peerDependency' | 'optionalDependency';
  versionConstraint: string;
}

export interface DependencyGraph {
  nodes: Map<string, DependencyNode>;
  edges: DependencyEdge[];
  rootPackage: string;
  analyzedAt: Date;
}

// Package metadata
export interface PackageMetadata {
  description?: string;
  license?: string;
  homepage?: string;
  repository?: string;
  author?: string;
  maintainers?: string[];
  keywords?: string[];
  lastPublished?: Date;
  downloads?: DownloadStats;
}

export interface DownloadStats {
  weekly: number;
  monthly: number;
  yearly: number;
}

export interface BundleSizeInfo {
  raw: number;
  gzip: number;
  treeshakeable: boolean;
  sideEffects: boolean | string[];
}

// Analysis types
export interface VersionConflict {
  packageName: string;
  versions: VersionConflictDetail[];
  severity: 'low' | 'medium' | 'high';
}

export interface VersionConflictDetail {
  version: string;
  requiredBy: string[];
  constraint: string;
}

export interface UpdateRecommendation {
  packageName: string;
  currentVersion: string;
  latestVersion: string;
  updateType: 'major' | 'minor' | 'patch';
  breaking: boolean;
  changelog?: string;
}

export interface ImpactAnalysis {
  packageName: string;
  directDependents: string[];
  transitiveDependents: string[];
  totalImpactedPackages: number;
  bundleSizeContribution: number;
  bundleSizePercentage: number;
}

// Re-export all types from submodules
export * from './visualization';
export * from './errors';
export * from './vulnerability';