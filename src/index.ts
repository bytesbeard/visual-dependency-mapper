/**
 * Visual Dependency Mapper
 * 
 * An interactive graph visualization tool for exploring and analyzing
 * complex project dependency trees.
 * 
 * @example
 * ```typescript
 * import { VulnerabilityScanner, DEFAULT_ANALYSIS_CONFIG } from 'visual-dependency-mapper';
 * 
 * const scanner = new VulnerabilityScanner({
 *   enableNpmAudit: true,
 *   enableSnyk: true,
 *   snykToken: process.env.SNYK_TOKEN,
 * });
 * 
 * const results = await scanner.scan('/path/to/project');
 * console.log(`Found ${results.vulnerabilities.length} vulnerabilities`);
 * ```
 * 
 * @packageDocumentation
 */

// Export all types
export * from './types';

// Export services
export { VulnerabilityScanner } from './services/vulnerability-scanner';

/**
 * Library version
 */
export const VERSION = '0.1.0';

/**
 * Supported package manager formats
 */
export const SUPPORTED_FORMATS = [
  'package.json',
  'package-lock.json',
  'yarn.lock',
  'pnpm-lock.yaml',
] as const;

export type SupportedFormat = typeof SUPPORTED_FORMATS[number];
