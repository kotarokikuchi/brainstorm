// Demo data of the README screenshots (tools/screenshots.mjs), one file per interface language.
// STRINGS: English text used in screenshots.mjs → translation; a missing key stays in English. "board:" keys
// only apply to the board, where the text has to fit inside a shape.
export const STRINGS = {
  'Product launch': '产品发布', 'Research': '调研', 'User interviews': '用户访谈',
  'Competitors': '竞品', 'Pricing': '定价', 'Positioning': '定位', 'Survey results': '问卷结果',
  'Product': '产品', 'MVP scope': 'MVP 范围', 'Must have': '必备', 'Nice to have': '锦上添花', 'Beta testers': '内测用户',
  'Roadmap': '路线图', 'Risks': '风险', 'Timeline': '时间表', 'Budget': '预算', 'Marketing': '市场推广',
  'Landing page': '落地页', 'board:Landing page': '落地页', 'Launch post': '发布文章', 'Draft by Friday': '周五前完成初稿',
  'Newsletter': '邮件通讯', 'Demo video': '演示视频', 'Team': '团队', 'Design': '设计', 'Engineering': '研发', 'Support': '客服',
  'Private beta — March': '内测：3 月', 'Public launch — May': '公开发布：5 月',
  'Q1 goals': '第一季度目标', 'Growth': '增长', 'Sign-ups': '注册量', 'Activation': '激活率', 'Quality': '质量',
  'Bug backlog': '遗留 Bug', 'Test coverage': '测试覆盖率',
  'Reading list': '阅读清单', 'Books': '书籍', 'Articles': '文章', 'Talks': '演讲',
  'Sign-up flow': '注册流程', 'Visitor': '访客', 'Sign up?': '注册？', 'yes': '是', 'no': '否',
  'Onboarding': '新手引导', 'First project': '第一个项目',
  'Send a reminder e-mail after 3 days': '3 天后发送提醒邮件',
  'Measure: time from sign-up to first project': '衡量指标：从注册到创建第一个项目的时间',
  'Home page wireframe': '首页线框图',
  'Code review': '代码审查', 'Commit messages': '提交信息', 'Meeting notes': '会议纪要',
  'review': '审查', 'engineering': '研发', 'security': '安全', 'writing': '写作', 'v1 – first draft': 'v1 – 初稿',
  'Work': '工作', 'Clients': '客户', 'Personal': '个人', 'Prompt library': '提示词库',
  'Phase 1': '第一阶段', 'Milestones': '里程碑',
  'Add an examples section and make the instructions more direct.': '增加一个示例部分，并让操作说明更直接。',  // request typed into the LLM assistant,
  'Draw the password recovery flow next to the sign-up.': "在注册流程旁边画出找回密码的流程。",  // request typed into the LLM assistant of a board,
  'Add a branch with the launch risks and what to do about each one.': "添加一个分支，列出发布的风险以及每项风险的应对办法。",  // request typed into the LLM assistant of a map
};

// the "Code review" skill: [named version, current text]
export const SKILL = [`---
name: code-review
description: 审查 Pull Request 的正确性和清晰度
---

# 代码审查

## 何时使用

当用户请求审查 diff 或 Pull Request 时。

## 操作说明

1. 评论之前先通读整个 diff。
2. 先报告 Bug，最后再谈代码风格。
`, `---
name: code-review
description: 审查 Pull Request 的正确性、安全性和清晰度
---

# 代码审查

## 何时使用

当用户请求审查 diff、分支或 Pull Request 时。

## 操作说明

1. 评论之前先通读**整个 diff**。
2. 先报告 Bug，再报告安全问题，最后再谈代码风格。
3. 每个问题都要给出 \`文件:行号\` 和具体的失败场景。

> 绝不批准自己没有读过的代码。

| 严重程度 | 含义 |
|----------|------|
| 致命 | 数据丢失或安全漏洞 |
| 重要 | 行为错误 |
| 轻微 | 可读性 |

## 检查清单

- [x] 测试覆盖了本次改动
- [ ] 错误路径已处理
`];
