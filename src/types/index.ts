// Core dependency types for Visual Dependency Mapper

export interface PackageIdentifier {
  name: string;
  version: string;
  registry?: 'npm' | 'yarn' | 'pnpm' | 'custom';
}

export interface Dependency extends PackageIdentifier {
  id: string;
  dependencies: Map<string, Dependency>;
  devDependency: boolean;
  peerDependency: boolean;
  optionalDependency: boolean;
  bundleSize?: BundleSizeInfo;
  vulnerabilities: Vulnerability[];
  license?: string;
  deprecated?: boolean;
  deprecationMessage?: string;
}

export interface BundleSizeInfo {
  raw: number;
  gzipped: number;
  minified: number;
  percentOfTotal?: number;
}

export type VulnerabilitySeverity = 'critical' | 'high' | 'medium' | 'low' | 'info';

export interface Vulnerability {
  id: string;
  title: string;
  severity: VulnerabilitySeverity;
  description: string;
  cwe?: string[];
  cvss?: number;
  patchedVersions?: string;
  recommendation?: string;
  source: 'npm-audit' | 'snyk' | 'github-advisory' | 'manual';
  url?: string;
  publishedAt?: Date;
}

export interface VersionConflict {
  packageName: string;
  versions: string[];
  dependencyPaths: string[][];
  recommendation?: string;
  resolutionStrategy?: 'dedupe' | 'alias' | 'override' | 'manual';
}

export interface UpdateRecommendation {
  package: PackageIdentifier;
  currentVersion: string;
  latestVersion: string;
  recommendedVersion: string;
  updateType: 'major' | 'minor' | 'patch';
  breakingChanges?: string[];
  changelog?: string;
  publishedAt?: Date;
}

export interface DependencyTree {
  root: Dependency;
  flatList: Map<string, Dependency>;
  totalCount: number;
  maxDepth: number;
  conflicts: VersionConflict[];
  circularDependencies: string[][];
}

export interface AnalysisResult {
  tree: DependencyTree;
  vulnerabilities: Vulnerability[];
  bundleAnalysis: BundleAnalysis;
  recommendations: UpdateRecommendation[];
  analyzedAt: Date;
  analysisVersion: string;
}

export interface BundleAnalysis {
  totalSize: BundleSizeInfo;
  largestDependencies: Array<{ dependency: PackageIdentifier; size: BundleSizeInfo }>;
  duplicates: Array<{ name: string; versions: string[]; wastedBytes: number }>;
  treeshakeable: number;
  nonTreeshakeable: number;
}

// Utility type helpers
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
