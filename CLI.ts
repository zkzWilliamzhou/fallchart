#!/usr/bin/env node

/**
 * CLI for fallchart - Visualize fallout chains
 */

import { FallChartGenerator, Proposition, FallChain } from './fallchart.js';
import * as fs from 'fs';
import * as path from 'path';

interface CLIArgs {
  input?: string;
  output?: string;
  format?: 'mermaid' | 'html';
  theme?: 'light' | 'dark';
  help?: boolean;
}

function parseArgs(): CLIArgs {
  const args = process.argv.slice(2);
  const result: CLIArgs = {};
  
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    switch (arg) {
      case '--input':
      case '-i':
        result.input = args[++i];
        break;
      case '--output':
      case '-o':
        result.output = args[++i];
        break;
      case '--format':
      case '-f':
        result.format = args[++i] as 'mermaid' | 'html';
        break;
      case '--theme':
        result.theme = args[++i] as 'light' | 'dark';
        break;
      case '--help':
      case '-h':
        result.help = true;
        break;
    }
  }
  
  return result;
}

function printHelp(): void {
  console.log(`
fallchart - Visualize fallout chains

Usage: fallchart [options]

Options:
  -i, --input <path>     Input file (JSON format)
  -o, --output <path>    Output file
  -f, --format <format>  Output format: mermaid or html (default: mermaid)
  -t, --theme <theme>    Theme: light or dark (default: light)
  -h, --help             Show this help

Examples:
  fallchart -i chains.json -o chart.mmd
  fallchart -i data/ -f html -o report.html
`);
}

function main(): void {
  const args = parseArgs();
  
  if (args.help || !args.input) {
    printHelp();
    process.exit(args.help ? 0 : 1);
  }
  
  try {
    const inputData = JSON.parse(fs.readFileSync(args.input, 'utf-8'));
    const generator = new FallChartGenerator();
    
    for (const chainData of inputData.chains || []) {
      const chain: FallChain = {
        id: chainData.id,
        name: chainData.name,
        type: chainData.type,
        items: chainData.items,
        strength: chainData.strength || 1.0
      };
      generator.addChain(chain);
    }
    
    for (const propData of inputData.propositions || []) {
      const prop: Proposition = {
        id: propData.id,
        type: propData.type,
        content: propData.content,
        source: propData.source,
        priority: propData.priority || 'medium',
        position: propData.position || { row: 0, col: 0 }
      };
      generator.addProposition(prop);
    }
    
    const config = {
      theme: args.theme || 'light',
      format: args.format || 'mermaid',
      showPriority: true,
      clusterBy: 'type' as const
    };
    
    const output = config.format === 'mermaid' 
      ? generator.generateMermaid(config)
      : '<html><body>' + generator.generateMermaid(config) + '</body></html>';
    
    if (args.output) {
      fs.writeFileSync(args.output, output, 'utf-8');
      console.log(`Chart written to ${args.output}`);
    } else {
      console.log(output);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
}

main();