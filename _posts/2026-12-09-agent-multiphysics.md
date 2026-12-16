---
layout: post
title: 利用 Agent 开发多物理场求解器
date: 2026-12-09
lang: zh-CN
toc:
  beginning: true
  label: 目录
description: 从云雨演化、火山喷发到沙丘形成，谈谈我如何与 Agent 一起设计、验证和迭代开发多物理场求解器。
simulations:
  - id: waves
    name: 云和雨
    folder: solver
    captions:
      - title: 上图 · Kelvin–Helmholtz 云。
        description: 云层上下的风速不同，云顶有时会像一排海浪那样翻卷。左图为模拟结果。
      - title: 下图 · 雨幡。
        description: 雨滴在落地前蒸发，云底垂下的雨丝在半空中渐渐消散。左图和中图为模拟结果。
    rows:
      - media:
          - { file: wave-ground, width: 1920, height: 480, label: 地面仰视 }
          - photo: /assets/img/solver/fluctus.jpg
            width: 3600
            height: 2255
            label: 挪威劳克维克上空的 Kelvin–Helmholtz 云
            credit: 右上 · 挪威劳克维克，© June Grønseth
            source: https://cloudatlas.wmo.int/zh-hans/clouds-supplementary-features-fluctus.html
            provider: WMO《国际云图集》P.7.17
      - media:
          - { file: virga-side, width: 1200, height: 864, label: 云层与雨幡 }
          - { file: virga-diameter, width: 1200, height: 864, label: 液滴湿直径 }
          - photo: /assets/img/solver/sandias-virga.jpg
            width: 2138
            height: 1717
            label: 桑迪亚山上空的雨幡
            credit: 右下 · 桑迪亚山上空的雨幡，L’eau Bleue
            provider: Wikimedia Commons
            source: https://commons.wikimedia.org/wiki/File:Virga_Over_the_Sandias_(52911716907).jpg
            license: CC BY-SA 2.0
            license_url: https://creativecommons.org/licenses/by-sa/2.0/
  - id: plume
    name: 火山喷发
    folder: gallery
    captions:
      - title: 火山喷发柱与伞云。
        description: 火山灰和气体冲向高空，形成喷发柱，顶部向四周铺展，形似伞盖。左上图和下图为模拟结果。
    rows:
      - media:
          - { file: volcanic-ash-cloud, width: 1600, height: 1200, label: 地面仰视 }
          - photo: /assets/img/solver/pinatubo.jpg
            width: 4
            height: 3
            focus: true
            label: 1991 年 6 月 12 日菲律宾皮纳图博火山喷发
            credit: 右上 · 1991 年 6 月 12 日，D. Harlow / USGS（公有领域）
            source: https://www.usgs.gov/media/images/eruption-cloud-mt-pinatubo-1991
            provider: 皮纳图博火山喷发实景
      - media:
          - { file: volcanic-eruption-plume, width: 2400, height: 960, label: 正侧视四联图 }
  - id: dune
    name: 新月形沙丘
    folder: gallery
    captions:
      - title: 新月形沙丘。
        description: 从上往下看，沙丘像一弯新月，中部高，两翼低而尖，指向沙丘移动的方向。下排为模拟结果。
    rows:
      - media:
          - photo: /assets/img/solver/khawr-al-udayd.jpg
            width: 5
            height: 2
            focus: true
            label: 卡塔尔 Khawr al Udayd 的新月形沙丘，点击查看完整原图
            credit: 左上 · 卡塔尔 Khawr al Udayd（局部，水平翻转） · Em and Ernie
            provider: Wikimedia Commons
            source: https://commons.wikimedia.org/wiki/File:Dunes_at_Khawr_al_Udayd_in_2004.jpg
            license: CC BY-SA 2.0
            license_url: https://creativecommons.org/licenses/by-sa/2.0/
          - photo: /assets/img/solver/noachis.jpg
            width: 5
            height: 2
            focus: true
            label: 火星上的新月形沙丘，点击查看完整原图
            credit: 右上 · 火星（旋转 180°） · NASA/JPL-Caltech/UArizona
            provider: HiRISE
            source: https://www.uahirise.org/PSP_007676_1385
      - media:
          - { file: barchan-top, width: 960, height: 1440, label: 成形过程 }
          - { file: barchan-oblique, width: 960, height: 1440, label: 近床流动 }
_styles: |
  #markdown-content .note-term { white-space: nowrap; }
  #markdown-content .note-ref { vertical-align: super; font-size: 11px; line-height: 0; padding: 0 2px; color: var(--global-theme-color); }
  @media (pointer: coarse) {
    #markdown-content .note-ref { position: relative; }
    #markdown-content .note-ref::after { content: ""; position: absolute; top: 50%; left: 50%; width: 24px; height: 24px; transform: translate(-50%, -50%); }
  }
  #markdown-content .note-ref, #注释 + ol li { scroll-margin-top: 100px; }
  #markdown-content #注释 + ol li { color: var(--global-gray-text-color); }
  .solver-note { position: fixed; z-index: 1100; width: min(360px, 100vw - 40px); padding: 14px; background: var(--global-card-bg-color); color: var(--global-body-gray-color); border: 1px solid var(--global-divider-color); box-shadow: 0 3px 18px #0002; font-size: 14px; line-height: 1.65; overflow: auto; overflow-wrap: anywhere; }
  .blog-article .post-header .post-title { font-size: 40px; text-align: left; }
  .blog-article .post-header :is(.post-meta, .blog-post-meta__item) { font-size: 14px; color: var(--global-gray-text-color); }
  body .blog-article #markdown-content :is(p, li, blockquote, h2, h3) { text-align: left; }
  body .blog-article #markdown-content { font-size: 16px; line-height: 1.9; overflow-wrap: anywhere; }
  body .blog-article #markdown-content > :is(p, ol, blockquote, :where(.highlighter-rouge)) { margin: 16px 0; }
  body .blog-article #markdown-content :is(p, li) { line-height: inherit; }
  body .blog-article #markdown-content :is(blockquote, li) p { line-height: inherit; margin: 0; font-size: inherit; color: inherit; }
  body .blog-article #markdown-content > blockquote { padding: 0; font-size: 15px; line-height: 1.75; color: var(--global-gray-text-color); }
  body .blog-article #markdown-content > hr { margin: 40px 0 32px; border: 0; border-top: 1px solid var(--global-divider-color); }
  body .blog-article #markdown-content > blockquote:has(+ h2) { font-size: 16px; line-height: 1.9; margin: 0 0 5px; }
  body .blog-article #markdown-content > blockquote:has(+ h2) p { text-align: left; font-weight: 400; color: var(--global-gray-text-color) !important; }
  body .blog-article #markdown-content > h2 { font-size: 28px; margin: 0 0 16px; }
  body .blog-article #markdown-content > h3 { font-size: 18px; line-height: 1.45; margin: 32px 0 12px; }
  body .blog-article #markdown-content > h3 + p { margin-top: 0; }
  body .blog-article #markdown-content > ol { padding-left: 1.6rem; list-style-position: outside; }
  body .blog-article #markdown-content > ol > li { margin: 0; padding-left: .2rem; font-size: inherit; }
  body .blog-article #markdown-content > ol > li + li { margin-top: 8px; }
  body .blog-article #markdown-content > :is(#参考资料, #注释) + ol { font-size: 14px; line-height: 1.65; }
  body .blog-article #markdown-content mjx-container[display="true"] { text-align: center; margin: 16px 0 !important; }
  body .blog-article #markdown-content pre.highlight, #markdown-content pre.highlight code { font-size: 14px; font-family: monospace; margin: 0; }
  body .blog-article #markdown-content > :is(figure, .solver-cases) { margin: 28px 0; }
  body .blog-article #markdown-content figure > figcaption { margin: 12px 0 0; font-size: 14px; line-height: 1.65; font-style: normal; text-align: left; color: var(--global-gray-text-color) !important; }
  body .blog-article #markdown-content > figure > figcaption { text-align: center; text-align-last: center; }
  #markdown-content .solver-diagram { overflow-x: auto; margin: 0; background: white; }
  #markdown-content .solver-diagram img { display: block; margin: auto; max-width: 100%; height: auto; border: none; border-radius: 0; box-shadow: none; }
  .diagram-toggle { display: none; }
  #markdown-content pre { overflow: auto; white-space: pre; }
  .case-picker:not([hidden]) { display: flex; gap: 1.3rem; margin-bottom: 1rem; }
  .case-picker button { font: inherit; color: var(--global-text-color); border: 0; border-bottom: 2px solid transparent; background: none; padding: .25rem 0; }
  .case-picker button[aria-pressed=true] { color: var(--global-theme-color); border-color: currentColor; }
  .case-picker span { font-size: .75em; margin-right: .4rem; }
  .case-row { display: flex; gap: clamp(4px, 1vw, 12px); align-items: stretch; }
  .case-row + .case-row { margin-top: clamp(4px, 1vw, 12px); }
  .case-cell { min-width: 0; flex-basis: 0; }
  .case-cell video, .case-cell img { display: block; width: 100%; height: 100%; object-fit: contain; }
  .case-credit { display: block; margin-top: 8px; font-size: 13px; line-height: 1.65; text-align: left; color: var(--global-gray-text-color); color: color-mix(in srgb, var(--global-gray-text-color) 90%, var(--global-bg-color)); }
  .case-credit + .case-credit { margin-top: 4px; }
  .case-focus { display: block; position: relative; overflow: hidden; width: 100%; height: 100%; cursor: zoom-in; }
  .case-focus img { position: absolute; width: 100%; height: 100%; object-fit: cover; max-width: none; left: 0; top: 0; }
  #dune .case-cell:last-child .case-focus img { object-position: 50% 41%; transform: rotate(180deg); }
  #dune .case-cell:first-child .case-focus img { object-position: 50% 79%; transform: scaleX(-1); }
  .case-view { margin: 0; }
  .case-caption { display: block; text-align: left; color: var(--global-gray-text-color); }
  .case-caption strong { color: var(--global-text-color); }
  .case-caption + .case-caption { margin-top: 4px; }
  @media (max-width: 719px) {
    #markdown-content .solver-diagram picture img { width: 16.875em !important; }
    #markdown-content .solver-diagram.is-expanded img { min-width: 135%; max-width: none; }
    .diagram-toggle { display: block; margin: 0 0 .25rem auto; padding: .4rem; font: inherit; font-size: 14px; background: none; border: none; color: var(--global-theme-color); }
  }
  @media (max-width: 600px) {
    .case-picker:not([hidden]) { justify-content: space-between; gap: .25rem; font-size: .9rem; }
    .case-picker span { display: none; }
    .blog-article .post-header .post-title { font-size: 28px !important; }
    body .blog-article #markdown-content > h2 { font-size: 22px; }
  }
---

真实世界存在多种物理过程的耦合演化。统一模拟这些物理过程及其耦合，构建真实世界的数字孪生，将为人类与<span class="note-term">智能体（AI Agent）<a class="note-ref" id="ref-1" aria-describedby="note-1" href="#note-1" aria-label="注释 1">1</a></span>提供一个便捷的科学探索环境。

{% include solver-cases.liquid %}

现今，GPU 算力的持续增长扩展了可模拟的问题规模，Coding Agent 的能力突破又极大加速了迭代开发的整个流程——使得构建多物理场仿真平台成为可能。这两方面的进展，也自然引出两项基本决策：

1. **GPU-first**：以 GPU 为主要计算平台。  
   AI 时代催生了“算力—智能”这一新的资源链条。随着社会资源向以 GPU 为核心的算力基建倾斜，GPU 集群的规模与性能正经历前所未有的爆发。科学计算应当顺应这一基础设施演进的浪潮：求解器从设计之初就应原生围绕 GPU 而非传统的 CPU 来开发和优化。

2. **Agent-oriented**：开发与使用都面向智能体。  
   智能体在代码编写、数学推理与高信息吞吐上的优势，正重塑多物理场仿真平台的研发与使用方式。在开发侧，应面向智能体构建鲁棒的 <span class="note-term">harness<a class="note-ref" id="ref-2" aria-describedby="note-2" href="#note-2" aria-label="注释 2">2</a></span>，支撑其高效完成设计、实现、验证与迭代；在使用侧，智能体将更高效地承担模拟配置、运行与分析等任务，直接使用者也随之从人类向智能体转变，因此需提供易于智能体接入的 API。

要构建这样的多物理场仿真平台，我们需要解决以下三方面问题：

1. **架构设计**：如何面向多物理场复杂耦合，设计统一、可扩展且易于开发维护的求解器架构？
2. **评估体系**：如何建立覆盖多个层次的验证与评估体系，以评估物理模型的适用性、数值计算的准确性与求解器的计算性能？
3. **开发闭环**：如何以仿真目标和物理约束为牵引，将架构开发、验证评估与迭代优化组织成持续演进的开发闭环？

接下来，我将以近期正在开发的多物理场求解器为例，分享一些设计思路和实践经验。

---

> 如何面向多物理场复杂耦合，设计统一、可扩展且易于开发维护的求解器架构？

## 一、组件化设计

<strong>将数学描述相同的一类物理过程抽象为一种通用组件，再定义各种通用组件之间的耦合关系，组件和耦合各自封装适配的数值方法与计算实现。</strong>组件实例各自管理状态。例如，暖云模拟中的温度场和水汽场可以共用同一套输运算子。耦合模型规定需要连接哪些组件、读取哪些量、更新哪些量。组装时按配置连接具体实例，并检查它们是否满足耦合模型的要求。统一运行编排层负责调度物理系统的时间推进。<strong>物理系统的组装配置可在支持的范围内任意变化，但通用组件、耦合关系、对应的数值实现以及运行流程，均可复用。</strong>

<figure class="solver-figure">
<div class="solver-diagram" tabindex="0" role="region" aria-label="组件化设计与运行流程示意图"><img src="/assets/img/solver/01-architecture.svg" alt="组件化设计与运行流程示意图" style="width: 25.0em"></div>
<figcaption>组件化设计与运行流程示意图</figcaption>
</figure>

### 实践示例：云的演化模拟

云的演化是一个典型的多物理耦合过程，涉及空气流动、热量和水汽的输运，以及云滴的运动、凝结与蒸发。该系统中可以抽象出三类组件（由 N-S 方程描述的流场；由对流扩散方程描述的标量场；由牛顿运动定律和相变动力学方程描述的拉格朗日颗粒）与四个物理对象（流场、温度场、水汽场、云滴）：

<figure class="solver-figure">
<div class="solver-diagram" tabindex="0" role="region" aria-label="三类组件与四个物理对象"><picture><source media="(max-width: 719px)" srcset="/assets/img/solver/02-components-and-objects-mobile.svg"><img src="/assets/img/solver/02-components-and-objects.svg" alt="三类组件与四个物理对象" style="width: 40.625em"></picture></div>
</figure>

这些物理对象通过下图所示的四种耦合模型相互作用：

<figure class="solver-figure">
<div class="solver-diagram" tabindex="0" role="region" aria-label="四种耦合元件示意图"><picture><source media="(max-width: 719px)" srcset="/assets/img/solver/03-coupling-elements-mobile.svg"><img src="/assets/img/solver/03-coupling-elements.svg" alt="四种耦合元件示意图" style="width: 40.0em"></picture></div>
<figcaption>几种“耦合元件”，其中空心圆表示只读取该组件的状态，箭头表示会更新该组件的状态。</figcaption>
</figure>

例如，标量输运刻画了流体运动如何输运温度与水汽，虚温浮力则刻画了温度和水汽含量造成的空气密度差如何反过来驱动空气流动。

将这些物理对象和耦合关系组装起来，就构成了描述云演化的一个完整物理系统：

<figure class="solver-figure">
<div class="solver-diagram" tabindex="0" role="region" aria-label="云演化多物理场系统组装连接图"><img src="/assets/img/solver/04-cloud-system.svg" alt="云演化多物理场系统组装连接图" style="width: 27.5em"></div>
<figcaption>描述“云的演化过程”的一套物理模型</figcaption>
</figure>

---

> 如何建立覆盖多个层次的验证与评估体系，以评估物理模型的适用性、数值计算的准确性与求解器的计算性能？

## 二、分层验证与评估体系

验证与评估体系是 Agent harness 的重要组成部分，为智能体的开发工作提供明确要求和持续反馈。针对科学计算这一具体场景，我们制定了五个层级的验证与评估环节：

1. **理论依据**（Agent 审查）  
   由 Agent 交叉审查文献与推导，核查物理描述与数值方法是否有充分依据。必要时用 Lean 对推导中的关键数学结论进行形式化证明。
2. **代码实现**（Agent 审查 + 程序化校验）  
   实现阶段由 Agent 交叉检查公式与代码的一致性，按需进行量纲检查或用数值脚本核对计算。开发后通过纳入 <span class="note-term">CI<a class="note-ref" id="ref-3" aria-describedby="note-3" href="#note-3" aria-label="注释 3">3</a></span> 的自动化测试，检查程序在局部和整体上是否符合既定的算法、耦合与运行规则。

3. **数值方法**（程序化校验）  
   通过误差分析、网格与时间步细化等测试，评估数值误差、收敛性与稳定性。
4. **物理规律**（程序化校验）  
   通过相应算例，检验计算结果是否符合适用的守恒关系、标度律等物理规律。
5. **外部参考**（程序化校验 + 人类专家审查）  
   通过数值实验，定性或定量复现外部参考结果（如数值模拟 benchmark、实验或观测数据）。是否达到复现要求，还需人类专家辅助<span class="note-term">判断。<a class="note-ref" id="ref-4" aria-describedby="note-4" href="#note-4" aria-label="注释 4">4</a></span>

### 将开发视为优化

基于上述五层验证与评估体系，求解器开发可形式化抽象为如下带约束的双目标优化问题：

设 $x$ 表示一个候选方案，包含物理模型、数值格式和程序实现。有理论依据①、且代码实现正确②的候选方案构成集合 $F$。在 $F$ 中，我们希望找到满足数值要求③、遵循物理规律④、与参考结果相符⑤的方案，并尽量减少计算用时 $T(x)$ 与显存占用 $M(x)$：

$$\begin{aligned} \min_{x \in F}\quad & \bigl(T(x),\, M(x)\bigr) \\ \mathrm{s.t.}\quad & \mathbf{g}_3(x) \leq \mathbf{0}, && \text{③ 数值方法约束} \\ & \mathbf{g}_4(x) \leq \mathbf{0}, && \text{④ 物理规律约束} \\ & \mathbf{g}_5(x) \leq \mathbf{0}. && \text{⑤ 外部参考约束} \end{aligned}$$

其中 $\mathbf{g}_k(x)$ 包含第 $k$ 层的各项约束。

实际开发中，针对一个具体任务，根据改动的影响范围启用相应的验证层级。需要评估性能时，测量计算用时 $T(x)$ 和显存占用 $M(x)$。比较同一数值方法的不同实现时固定计算负载，比较不同数值方法时考察求解同一问题并达到相同精度要求所需的开销。Agent 根据任务目标和评估结果提出新方案，在既定的约束条件下持续寻求<span class="note-term"><strong>帕累托改善</strong><a class="note-ref" id="ref-5" aria-describedby="note-5" href="#note-5" aria-label="注释 5">5</a></span>。

---

> 如何以仿真目标和物理约束为牵引，将架构开发、验证评估与迭代优化组织成持续演进的开发闭环？

## 三、求解器与 harness 共同演进

**我们在开发求解器的同时，也构建面向其开发的 Agent harness，使两者在相互反馈中共同演进。**

<figure class="solver-figure">
<div class="solver-diagram" tabindex="0" role="region" aria-label="求解器与 Agent harness 的开发闭环图"><img src="/assets/img/solver/05-development-loop.svg" alt="求解器与 Agent harness 的开发闭环图" style="width: 32.7541875em"></div>
<figcaption>开发闭环</figcaption>
</figure>

构建者明确开发目标，决定关键取舍。Agent 查阅文献和项目的设计决策、修改求解器、按既定规则验证和评估改动，再根据结果调整方案，迭代完善。开发与审查中遇到的问题也会暴露 harness 的不足。我们据此改进规则、流程与工具，并在后续任务中检验开发效率是否提高、结果是否满足质量要求、返工是否减少。

### 开发流程与 harness 示例

在求解器构建过程中，我用 GitLab 管理整个项目，用 Codex 做具体开发。参照 DeepSeek 的 <span class="note-term">Super-agent<a class="note-ref" id="ref-6" aria-describedby="note-6" href="#note-6" aria-label="注释 6">6</a></span> 分工，一个会话担任项目经理，与我商讨开发进程并调度其他会话。每个开发会话负责一个 GitLab Issue 或一组相关 Issue。各会话通过 Issue 和合并请求（以及评论区）共享进展、信息，对齐项目上下文。所谓的开发 harness 包括 Agent 的全局规则、skills、知识库以及验证评估体系（见下方目录树）。

```text
solver/
├── AGENTS.md                              # 规定全局开发规则，指引任务流程
├── .agents/skills/                        # 按任务提供可复用的开发流程
│   ├── develop-physics-component/         # 设计并实现新组件或耦合关系
│   ├── implement-runtime-contract/        # 实现计算配置、IO 及相关运行编排
│   ├── check-physical-dimensions/         # 在编译时检查公式的量纲
│   ├── maintain-tests/                    # 添加或修改测试
│   ├── review-change/                     # 由独立 Agent 审查理论依据、代码改动与测试
│   └── ...
├── design/                                # 保留推导、选型过程与原型试验记录，便于追溯
├── docs/                                  # 始终保持最新
│   ├── adr/                               # 记录已采纳的架构决策及其依据
│   │   ├── 0007-component-coupling.md      # 规定组件状态归属与耦合绑定
│   │   ├── 0010-orthogonal-models-and-methods.md  # 模型与数值方法分离
│   │   ├── 0003-shared-runtime-orchestration.md   # 定义共享运行编排
│   │   └── ...
│   ├── reference/                         # 定义配置、IO 等接口
│   ├── theory/                            # 完备自洽的理论推导，阐明物理模型、数值方法及其适用条件
│   └── ...
├── src/                                   # 求解器实现
├── include/                               # 供各模块使用的共享接口
├── tests/
│   ├── verification/                      # 检查程序行为、算法实现与组件集成
│   ├── method_assessment/                 # 评估数值误差、收敛性与稳定性
│   ├── benchmarks/                        # 维护参考算例及其科学评估
│   ├── performance/                       # 测量用时、显存占用等计算性能
│   ├── support/                           # 提供共用的测试辅助代码
│   ├── ci-scheduling.md                   # CI 调度规则
│   └── ...
└── ...
```

---

## 后记

本文总结了我今年写多物理场求解器时的一些思考。构建这样的求解器的动机非常简单——我享受这种“在计算机中模拟自然现象”的过程，并且在 Agent（许愿机）的帮助下，我有能力利用自己的闲余时间做成它。

在这个过程中，我逐渐将自己解决问题的思维模式从“递进式”转变成了“端到端”，从逐步决定怎么做，转向先明确需求、目标与约束。人的精力可以更多地放在“精准的定义、合理的抽象、明确自洽的行为准则”而不是那些技术细节、奇技淫巧上，这有助于与 Agent 对齐语言，约束其行为方式（但不决定其实现路径），从而稳健高效地实现目标。（有趣的是，抽象来看，这两种思维模式的差异，非常类似于牛顿力学和拉格朗日力学之间的差异）

---

## 注释

1. {:#note-1} Agent 是能代表用户自主选择行动并调用工具完成任务的 AI 系统。 <a href="#ref-1" class="note-back" aria-label="返回正文 1">↩</a>
2. {:#note-2} Agent harness 是让模型能够作为 Agent 行动的系统。它处理任务输入，管理指令与上下文，编排工具调用，并返回结果。 <a href="#ref-2" class="note-back" aria-label="返回正文 2">↩</a>
3. {:#note-3} 持续集成（Continuous Integration，CI）：频繁集成代码变更，并通过自动化构建和测试及时发现问题。 <a href="#ref-3" class="note-back" aria-label="返回正文 3">↩</a>
4. {:#note-4} 计算流体力学中的 [V&V (Verification and Validation)](https://www.grc.nasa.gov/www/wind/valid/tutorial/overview.html) 是量化仿真结果可信度的核心标准。Verification 回答“是否正确地求解了方程？”，从数学与数值层面，检查计算过程有没有算错；Validation 回答“是否求解了正确的方程？”，在物理与现实层面，检查模型和结果是否贴近真实世界。在我们的分层中，②③覆盖了 verification，④⑤则可兼具两种功能。 <a href="#ref-4" class="note-back" aria-label="返回正文 4">↩</a>
5. {:#note-5} 帕累托改善：在不使任何目标变差的情况下，至少改善一个目标。在本文中，即计算用时和显存占用至少有一项减少，另一项不增加。 <a href="#ref-5" class="note-back" aria-label="返回正文 5">↩</a>
6. {:#note-6} Super-agent：一种能够跨会话保持上下文、同时推进多个任务且互不干扰的智能体形态及其系统架构。其双层架构中，Router 层负责交互和全局协调，Worker 层负责并发执行具体任务。 <a href="#ref-6" class="note-back" aria-label="返回正文 6">↩</a>

---

## 参考资料

1. OpenAI, “[A practical guide to building agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/),” Jan. 15, 2026.
2. M. Grace, J. Hadfield, R. Olivares, and J. De Jonghe, “[Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents),” Anthropic, Jan. 9, 2026.
3. NASA Glenn Research Center, “[Overview of CFD verification and validation](https://www.grc.nasa.gov/www/wind/valid/tutorial/overview.html),” NPARC Alliance CFD V&V Web Site, updated Feb. 10, 2021.
4. DeepSeek Harness Team, “[Super-agent 设计探索：迈向更自主的 Agent 系统](https://zhuanlan.zhihu.com/p/2099987320443237060),” Oct. 31, 2026.
5. Erik S. and B. Zhang, “[Building effective agents](https://www.anthropic.com/research/building-effective-agents),” Anthropic, Dec. 19, 2024.
6. Anthropic, “[2026 agentic coding trends report: How coding agents are reshaping software development](https://resources.anthropic.com/hubfs/2026%20Agentic%20Coding%20Trends%20Report.pdf),” Jan. 21, 2026.
7. R. Lopopolo, “[Harness engineering: Leveraging Codex in an agent-first world](https://openai.com/index/harness-engineering/),” OpenAI, Feb. 11, 2026.
8. L. Tan, “[All code is slop (except mine)](https://ai.engineer/code/2026/talks/lauren-tan),” AI Engineer CODE, Nov. 11, 2026. [Artesano study guide](https://artesano.build/all-code-is-slop) (compiled by M. Alvarado).
