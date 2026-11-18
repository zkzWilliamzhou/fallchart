/**
 * fallchart - Visualize all fallout chains in one network
 * 
 * Maps complete paths from requirements to implementation to user value.
 */

export interface Proposition {
  id: string;
  type: string;
  content: string;
  source: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  position: { row: number; col: number };
}

export interface FallChain {
  id: string;
  name: string;
  type: 'requirement' | 'implementation' | 'value';
  items: Proposition[];
  strength: number;
}

export interface VisualizationConfig {
  theme: 'light' | 'dark';
  showPriority: boolean;
  clusterBy: 'type' | 'priority' | 'none';
  format: 'mermaid' | 'html';
}

export class FallChartGenerator {
  private propositions: Map<string, Proposition> = new Map();
  private chains: Map<string, FallChain> = new Map();

  addProposition(prop: Proposition): void {
    this.propositions.set(prop.id, prop);
  }

  addChain(chain: FallChain): void {
    this.chains.set(chain.id, chain);
  }

  generateMermaid(config: VisualizationConfig = {
    theme: 'light',
    showPriority: true,
    clusterBy: 'type',
    format: 'mermaid'
  }): string {
    const lines: string[] = [];
    
    lines.push('graph TD');
    lines.push('  subgraph title["Fallout Chains"]');
    
    // Group propositions by type if configured
    for (const chain of Array.from(this.chains.values())) {
      const prefix = chain.id.replace(/-/g, '');
      lines.push(`  ${prefix}("${chain.name}")`);
      
      for (let i = 0; i < chain.items.length; i++) {
        const prop = chain.items[i];
        const nodeId = `${prefix}_${i}`.replace(/-/g, '');
        const label = config.showPriority 
          ? `${prop.content}\n[${prop.priority}]` 
          : prop.content;
        const style = this.getNodeStyle(prop.type, config.theme);
        lines.push(`  ${nodeId}["${label}"]${style}`);
        lines.push(`  ${prefix} --> ${nodeId}`);
      }
    }
    
    lines.push('  end');
    return lines.join('\n');
  }

  private getNodeStyle(type: string, theme: string): string {
    const colors = {
      light: { requirement: '#3498db', implementation: '#2ecc71', value: '#e74c3c' },
      dark: { requirement: '#9b59b6', implementation: '#1abc9c', value: '#e67e22' }
    };
    const color = colors[theme][type as keyof typeof colors[typeof theme]] || '#95a5a6';
    return `[style ${color}]`;
  }

  analyzeChains(): { coverage: number; gaps: string[] } {
    const allProps = Array.from(this.propositions.values());
    const linkedProps = new Set<string>();
    
    for (const chain of this.chains.values()) {
      chain.items.forEach(item => linkedProps.add(item.id));
    }
    
    const gaps: string[] = [];
    allProps.forEach(prop => {
      if (!linkedProps.has(prop.id)) {
        gaps.push(prop.id);
      }
    });
    
    return {
      coverage: linkedProps.size / allProps.length,
      gaps
    };
  }
}

export default FallChartGenerator;