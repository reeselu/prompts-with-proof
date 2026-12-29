[返回首页](README.zh-CN.md) · [English](COLLECTION.md)

# 精选来源

**32 个条目，逐个读过原文。** 这里收录的是候选作品。想直接看同一份材料的两种回答，请看[对照案例](README.zh-CN.md)。

链接固定到查阅时的版本。点击任务名可打开原文。长文件会定位到指定行，图片条目保留原作者署名。中文说明由本项目编写，原文语言各异。

[产品决策](#product) · [研究与学习](#research) · [写作与游戏](#writing) · [代码](#code) · [图像与分镜](#images) · [智能体技能](#skills)

<a id="product"></a>

## 产品决策

| 打开原文 | 来源 | 怎么试 |
| --- | --- | --- |
| [找出足以否决功能的假设](https://github.com/ai-boost/awesome-prompts/blob/87f86902a1ec3ac7072b938df78a86d9e4911d46/prompts/continuous_discovery_architect.txt) | ai-boost/awesome-prompts | 给出业务目标和候选功能，先看哪条假设一旦不成立，开发就该暂停。 |
| [设计一次用户访谈](https://github.com/ai-boost/awesome-prompts/blob/87f86902a1ec3ac7072b938df78a86d9e4911d46/prompts/ux_research_specialist.txt) | ai-boost/awesome-prompts | 带上访谈要支持的决策。检查问题有没有给对方反驳的空间。 |
| [听懂需求背后的目的](https://github.com/danielmiessler/Fabric/blob/4f51c7e8f8b838cb6eb5f9f1db9ce6e82d5f0113/data/patterns/identify_job_stories/system.md) | danielmiessler/Fabric | 输入访谈记录，把推测出来的动机当作下次要追问的问题。 |
| [给零散反馈归类](https://github.com/danielmiessler/Fabric/blob/4f51c7e8f8b838cb6eb5f9f1db9ce6e82d5f0113/data/patterns/analyze_product_feedback/system.md) | danielmiessler/Fabric | 附上原始反馈和产品目标。检查同一个人反复催促会不会影响排序。 |
| [复盘一通销售电话](https://github.com/danielmiessler/Fabric/blob/4f51c7e8f8b838cb6eb5f9f1db9ce6e82d5f0113/data/patterns/analyze_sales_call/system.md) | danielmiessler/Fabric | 给出产品背景和脱敏记录。找出哪句追问能让下次沟通更有效。 |

<a id="research"></a>

## 研究与学习

| 打开原文 | 来源 | 怎么试 |
| --- | --- | --- |
| [什么结果能推翻你的观点](https://github.com/danielmiessler/Fabric/blob/4f51c7e8f8b838cb6eb5f9f1db9ce6e82d5f0113/data/patterns/check_falsifiability/system.md) | danielmiessler/Fabric | 输入主张和衡量方法，看看成功标准是否一直在变。 |
| [拆解论点背后的事实主张](https://github.com/danielmiessler/Fabric/blob/4f51c7e8f8b838cb6eb5f9f1db9ce6e82d5f0113/data/patterns/analyze_claims/system.md) | danielmiessler/Fabric | 从一篇评论开始。逐一打开它引用的证据核实。 |
| [找到一场演讲中最有争议的原话](https://github.com/danielmiessler/Fabric/blob/4f51c7e8f8b838cb6eb5f9f1db9ce6e82d5f0113/data/patterns/extract_controversial_ideas/system.md) | danielmiessler/Fabric | 贴入有发言人标记的文字稿，引用前回到上下文核对。 |
| [用追问检验自己是否真懂](https://github.com/ai-boost/awesome-prompts/blob/87f86902a1ec3ac7072b938df78a86d9e4911d46/prompts/socratic_tutor.txt) | ai-boost/awesome-prompts | 先写出自己试过的解法，看下一问能否暴露理解上的缺口。 |
| [依据编号资料回答](https://github.com/langgptai/wonderful-prompts/blob/c8e5dbd3bc01740728fd1ab8f8d4f654a17e3697/README.md?plain=1#L1870-L1885) | langgptai/wonderful-prompts | 提供编号资料和一个问题。逐句检查引文能否支撑结论。 |
| [写出脱离上下文也能看懂的追问](https://github.com/langgptai/wonderful-prompts/blob/c8e5dbd3bc01740728fd1ab8f8d4f654a17e3697/README.md?plain=1#L1887-L1899) | langgptai/wonderful-prompts | 贴上原问题和回答。把生成的追问单独放到新对话，看能否独立读懂。 |
| [给提示词做一次初审](https://github.com/langgptai/wonderful-prompts/blob/c8e5dbd3bc01740728fd1ab8f8d4f654a17e3697/README.md?plain=1#L1119-L1136) | langgptai/wonderful-prompts | 用评分维度找歧义。改写是否有效，仍然要用相同材料跑一次。 |

<a id="writing"></a>

## 写作与游戏

| 打开原文 | 来源 | 怎么试 |
| --- | --- | --- |
| [诊断一场拖沓的戏](https://github.com/ai-boost/awesome-prompts/blob/87f86902a1ec3ac7072b938df78a86d9e4911d46/prompts/Creative_Writing_Coach.txt) | ai-boost/awesome-prompts | 提供一个场景和想要的情绪转折，改稿时保留叙述者自己的语气。 |
| [让玩家的选择留下后果](https://github.com/ai-boost/awesome-prompts/blob/87f86902a1ec3ac7072b938df78a86d9e4911d46/prompts/Immersive_Narrative_Designer.txt) | ai-boost/awesome-prompts | 给它一个两难选择。往后看两场戏，选择造成的后果还在不在。 |
| [检查游戏核心循环](https://github.com/ai-boost/awesome-prompts/blob/87f86902a1ec3ac7072b938df78a86d9e4911d46/prompts/game_designer.txt) | ai-boost/awesome-prompts | 给出一种资源、获得途径和消耗方式，找出玩家可能卡住的地方。 |
| [写一份新人能照着做的指南](https://github.com/ai-boost/awesome-prompts/blob/87f86902a1ec3ac7072b938df78a86d9e4911d46/prompts/technical_writer.txt) | ai-boost/awesome-prompts | 提供能跑的示例和前置条件，拿到新项目里从头走一遍。 |

<a id="code"></a>

## 代码

| 打开原文 | 来源 | 怎么试 |
| --- | --- | --- |
| [读懂陌生代码](https://github.com/danielmiessler/Fabric/blob/4f51c7e8f8b838cb6eb5f9f1db9ce6e82d5f0113/data/patterns/explain_code/system.md) | danielmiessler/Fabric | 先给一个短函数。用一个边界值复核它的解释。 |
| [把代码改动写成易审的合并说明](https://github.com/danielmiessler/Fabric/blob/4f51c7e8f8b838cb6eb5f9f1db9ce6e82d5f0113/data/patterns/write_pull-request/system.md) | danielmiessler/Fabric | 给出改动和目的。对照实际日志核实每一条测试声明。 |

<a id="images"></a>

## 图像与分镜

以下均摘自 YouMind-OpenLab 的 Nano Banana Pro 目录，链接指向带提示词和样图地址的原始段落。使用你有权使用的素材。

| 打开原文 | 来源 | 怎么试 |
| --- | --- | --- |
| [手绘通讯头图](https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts/blob/72dfb0a0852519b40f4555d38dc021aafa6ce7e0/README.md?plain=1#L289-L332) | `@akirakudo_ai` | 使用有权使用的头像。缩到手机宽度后，标题周围还要有留白。 |
| [复古发明图纸](https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts/blob/72dfb0a0852519b40f4555d38dc021aafa6ce7e0/README.md?plain=1#L401-L453) | `@AllaAisling` | 试试口袋大小的雨水收集器。图纸上的批注只作虚构装饰。 |
| [半照片、半几何的海报](https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts/blob/72dfb0a0852519b40f4555d38dc021aafa6ce7e0/README.md?plain=1#L1684-L1742) | `@octopusaia` | 选一张轮廓鲜明的照片，看抽象半幅能否保住原图的剪影。 |
| [方格纸手写食谱](https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts/blob/72dfb0a0852519b40f4555d38dc021aafa6ce7e0/README.md?plain=1#L2475-L2536) | `@AIGuideNote` | 从两份短食谱开始。出图后逐项核对原料用量。 |
| [十格烹饪分镜](https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts/blob/72dfb0a0852519b40f4555d38dc021aafa6ce7e0/README.md?plain=1#L2703-L2736) | `@Strength04_X` | 选择每一步变化都看得见的过程，按格检查先后顺序。 |
| [红黑两色独立刊物海报](https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts/blob/72dfb0a0852519b40f4555d38dc021aafa6ce7e0/README.md?plain=1#L4128-L4167) | `@HustleXR` | 试一个日常物件。缩成小图，看排线有没有盖掉主体。 |

<a id="skills"></a>

## 智能体技能

这些是为智能体设计的工作流程，有的依赖其他文件和工具。使用前先看清范围、所需权限和依赖。

| 打开原文 | 来源 | 怎么试 |
| --- | --- | --- |
| [把模糊需求写成可验收的开发目标](https://github.com/openai/skills/blob/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/define-goal/SKILL.md) | openai/skills | 给出目标和一个失败案例，检查智能体最终靠什么判断完成。 |
| [改代码前先定位故障](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging/SKILL.md) | obra/superpowers | 给出能复现的问题，找出实际表现第一次偏离预期的位置。 |
| [要求完成前出示验证证据](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/verification-before-completion/SKILL.md) | obra/superpowers | 给出验收标准，检查它是否拿出了本次运行的直接证据。 |
| [判断哪些审查意见值得采纳](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/receiving-code-review/SKILL.md) | obra/superpowers | 把审查意见和代码一起给它，看按意见修改后有什么可能损坏。 |
| [分析 GitHub Actions 失败日志](https://github.com/openai/skills/blob/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/gh-fix-ci/SKILL.md) | openai/skills | 需要 GitHub CLI 访问权限。先看诊断，再决定是否授权改动。 |
| [为界面确定视觉方向](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/frontend-design/SKILL.md) | anthropics/skills | 给出用户和最重要的一个操作。缩到手机宽度看视觉层级。 |
| [让初次阅读的人检验文档](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/doc-coauthoring/SKILL.md) | anthropics/skills | 给一版初稿，看完全不了解背景的人能否照着行动。 |
| [从用户界面测试本地应用](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/webapp-testing/SKILL.md) | anthropics/skills | 准备本地样例和明确的结束状态。这个流程需要 Playwright 和浏览器。 |

---

[推荐一个更好的版本](CONTRIBUTING.md)
