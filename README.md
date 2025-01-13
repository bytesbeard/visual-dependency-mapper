# visual-dependency-mapper

An interactive graph visualization tool for exploring and analyzing complex project dependency trees

## Installation

```bash
npm install
```

## Usage

```bash
npx ts-node src/index.ts
```

## Features

- Interactive force-directed graph rendering with zoom, pan, and node clustering for large dependency trees
- Real-time vulnerability scanning integration with npm audit and Snyk API with severity highlighting
- Dependency impact analysis showing bundle size contribution, version conflicts, and update recommendations
- Export capabilities including SVG diagrams, JSON reports, and shareable interactive HTML snapshots
- Comparison mode to diff dependencies between branches, versions, or different projects side-by-side
