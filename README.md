# fallchart

> **Install note (2026-12-03):** this project is not yet published to npm/PyPI. Install directly from GitHub until the first registry release.

[![Version](https://img.shields.io/npm/v/fallchart.svg)](https://npmjs.org/package/fallchart)
[![License](https://img.shields.io/npm/l/fallchart.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/%3C%2F%3E-TypeScript-%230074c1.svg)](https://www.typescriptlang.org/)

Visualize all fallout chains in one network. Map complete paths from requirements to implementation to user value.

---

## 项目概览

fallchart 将项目中的所有"坠落链"（fallout chains）可视化为交互式网络图。从需求（requirement） → 实现（implementation） → 用户价值（value）的完整路径一目了然。

**核心价值**：消除项目隐形价值链，让团队看到每一行代码如何推动业务价值。

## 安装

```bash
npm install -g github:zkzWilliamzhou/fallchart
# 或
npx fallchart
```

## 使用

### 基础用法

```bash
# 从 JSON 文件生成可视化图
fallchart -i chains.json -o chart.mmd

# 生成 HTML 报告
fallchart -i data/ -f html -o report.html
```

### 输入格式

```json
{
  "propositions": [
    {
      "id": "prop-001",
      "type": "requirement",
      "content": "用户需要登录",
      "source": "PRD",
      "priority": "high",
      "position": {"row": 1, "col": 0}
    }
  ],
  "chains": [
    {
      "id": "chain-001",
      "name": "认证功能",
      "type": "requirement",
      "items": ["prop-001"],
      "strength": 0.9
    }
  ]
}
```

## 命令行选项

| 选项 | 缩写 | 说明 |
|------|------|------|
| `--input` | `-i` | 输入文件路径 |
| `--output` | `-o` | 输出文件路径 |
| `--format` | `-f` | 输出格式: mermaid/html |
| `--theme` | `-t` | 主题: light/dark |
| `--help` | `-h` | 显示帮助信息 |

## 输出格式

### Mermaid 图

```mermaid
graph TD
  subgraph title["Fallout Chains"]
    chain0("认证功能")
    chain0_0["用户需要登录\n[high]"]
    chain0 --> chain0_0
  end
```

### HTML 报告

可在浏览器中直接打开，支持交互式浏览。

## API

```typescript
import { FallChartGenerator, Proposition, FallChain } from 'fallchart';

const generator = new FallChartGenerator();

// 添加命题
generator.addProposition({
  id: 'prop-001',
  type: 'requirement',
  content: '用户需要登录',
  source: 'PRD',
  priority: 'high',
  position: { row: 1, col: 0 }
});

// 添加坠落链
generator.addChain({
  id: 'chain-001',
  name: '认证功能',
  type: 'requirement',
  items: ['prop-001'],
  strength: 0.9
});

// 生成 Mermaid 图
const mermaid = generator.generateMermaid({
  theme: 'light',
  format: 'mermaid',
  showPriority: true,
  clusterBy: 'type'
});
```

## 开发

```bash
# 克隆仓库
git clone https://github.com/fallchart/fallchart.git
cd fallchart

# 安装依赖
npm install

# 开发模式
npm run dev

# 构建
npm run build

# 测试
npm test

# 构建发布
npm run build && npm publish
```

## 许可证

MIT License