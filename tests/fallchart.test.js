/**
 * Tests for fallchart
 * 
 * Run with: node --test tests/fallchart.test.js
 */

import assert from 'assert';
import { FallChartGenerator, Proposition, FallChain } from '../src/fallchart.js';

// Test data
const createTestProposition = (overrides = {}): Proposition => ({
  id: 'prop-001',
  type: 'requirement',
  content: '测试命题',
  source: 'test',
  priority: 'medium',
  position: { row: 1, col: 0 },
  ...overrides
});

const createTestChain = (overrides = {}): FallChain => ({
  id: 'chain-001',
  name: '测试链',
  type: 'requirement',
  items: ['prop-001'],
  strength: 1.0,
  ...overrides
});

// Test 1: 创建命题
function test_create_proposition() {
  const prop = createTestProposition();
  assert.strictEqual(prop.id, 'prop-001');
  assert.strictEqual(prop.type, 'requirement');
  console.log('✓ Test 1: 创建命题');
}

// Test 2: 添加命题到生成器
function test_add_proposition() {
  const generator = new FallChartGenerator();
  const prop = createTestProposition({ id: 'prop-002' });
  generator.addProposition(prop);
  assert.ok(generator.propositions.has('prop-002'));
  console.log('✓ Test 2: 添加命题到生成器');
}

// Test 3: 添加链
function test_add_chain() {
  const generator = new FallChartGenerator();
  const chain = createTestChain({ id: 'chain-002' });
  generator.addChain(chain);
  assert.ok(generator.chains.has('chain-002'));
  console.log('✓ Test 3: 添加链');
}

// Test 4: 生成 Mermaid 图
function test_generate_mermaid() {
  const generator = new FallChartGenerator();
  const prop = createTestProposition();
  generator.addProposition(prop);
  
  const mermaid = generator.generateMermaid();
  assert.ok(mermaid.includes('graph TD'));
  assert.ok(mermaid.includes(prop.id));
  console.log('✓ Test 4: 生成 Mermaid 图');
}

// Test 5: 分析链覆盖
function test_analyze_chains() {
  const generator = new FallChartGenerator();
  const prop1 = createTestProposition({ id: 'prop-001' });
  const prop2 = createTestProposition({ id: 'prop-002' });
  const chain = createTestChain({ items: ['prop-001'] });
  
  generator.addProposition(prop1);
  generator.addProposition(prop2);
  generator.addChain(chain);
  
  const analysis = generator.analyzeChains();
  assert.strictEqual(analysis.coverage, 0.5);
  assert.ok(analysis.gaps.includes('prop-002'));
  console.log('✓ Test 5: 分析链覆盖');
}

// Test 6: 主题支持
function test_theme_support() {
  const generator = new FallChartGenerator();
  const prop = createTestProposition();
  generator.addProposition(prop);
  
  const lightMermaid = generator.generateMermaid({ theme: 'light' });
  const darkMermaid = generator.generateMermaid({ theme: 'dark' });
  
  // 两种主题应该产生不同输出
  assert.ok(lightMermaid !== darkMermaid);
  console.log('✓ Test 6: 主题支持');
}

// Test 7: 优先级显示
function test_priority_display() {
  const generator = new FallChartGenerator();
  const prop = createTestProposition({ 
    priority: 'high',
    content: '高优先级任务'
  });
  generator.addProposition(prop);
  
  const mermaid = generator.generateMermaid({ showPriority: true });
  assert.ok(mermaid.includes('high'));
  console.log('✓ Test 7: 优先级显示');
}

// Test 8: 类型样式
function test_type_styles() {
  const generator = new FallChartGenerator();
  generator.addProposition(createTestProposition({ type: 'requirement' }));
  generator.addProposition(createTestProposition({ type: 'implementation' }));
  generator.addProposition(createTestProposition({ type: 'value' }));
  
  const mermaid = generator.generateMermaid({ theme: 'light' });
  assert.ok(mermaid.includes('#3498db') || mermaid.includes('style'));
  console.log('✓ Test 8: 类型样式');
}

// 运行所有测试
const tests = [
  test_create_proposition,
  test_add_proposition,
  test_add_chain,
  test_generate_mermaid,
  test_analyze_chains,
  test_theme_support,
  test_priority_display,
  test_type_styles
];

console.log('Running fallchart tests...\n');

let passed = 0;
let failed = 0;

for (const test of tests) {
  try {
    test();
    passed++;
  } catch (error) {
    console.error(`✗ ${test.name}: ${error.message}`);
    failed++;
  }
}

console.log(`\nResults: ${passed} passed, ${failed} failed`);

// Exit with error if any test failed
process.exit(failed > 0 ? 1 : 0);