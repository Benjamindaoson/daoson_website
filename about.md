---
layout: default
title: 关于我
title_en: About
permalink: /about/
description: 赖建铭 Benjamin Taoson 的技术方向、项目方法与个人思考。关注大模型、智能体系统、模型可靠性与机器人学习。
description_en: Benjamin Taoson's technical interests, approach to projects, and reflections on language models, agents, model reliability, and robot learning.
portfolio_shell: true
bilingual: true
---
{% assign profile = site.data.profile %}
<article class="portfolio-page profile-page">
  <header class="about-zh-header">
    <p class="page-kicker">关于我</p>
    <h1>赖建铭 <span>Benjamin Taoson</span></h1>
    <p class="page-lead">{{ profile.summary_zh }}</p>
    <div class="page-actions"><a class="btn" href="{{ '/projects/' | relative_url }}">查看作品与研究</a><a class="text-link" href="{{ '/contact/' | relative_url }}">联系我 →</a></div>
  </header>
  <header class="about-en-hero about-en-hero-compact">
    <div class="about-en-identity">
      <p class="page-kicker">ABOUT</p>
      <div class="about-en-title-line"><h1>Benjamin Taoson</h1><span>AI Researcher &amp; Engineer</span></div>
      <p class="about-en-intro">I build and study intelligent systems across foundation models, physical AI, autonomous agents, and AI-driven scientific discovery.</p>
    </div>
    <div class="about-en-links">
      <a href="{{ '/research/' | relative_url }}">Research →</a>
      <a href="{{ '/projects/' | relative_url }}">Projects →</a>
      <a href="{{ '/contact/' | relative_url }}">Contact →</a>
    </div>
  </header>
  <div class="about-en-only about-en-only-compact">
    <section class="about-en-directions">
      <div class="about-en-section-heading"><p class="page-kicker">RESEARCH DIRECTIONS</p></div>
      <div class="about-en-directions-grid">
        <article><span>01</span><div><strong>Foundation Models</strong><p>Pre-training · Post-training · Multimodal</p></div></article>
        <article><span>02</span><div><strong>Physical AI</strong><p>World Models · VLA</p></div></article>
        <article><span>03</span><div><strong>Autonomous Agent Systems</strong><p>Recursive Self-Improvement</p></div></article>
        <article><span>04</span><div><strong>AI for Science &amp; AI for AI</strong><p>Biomedical discovery · Original AI research</p></div></article>
      </div>
    </section>
    <section class="about-en-approach">
      <p class="page-kicker">RESEARCH APPROACH</p>
      <p><strong>Question first.</strong> Define the gap. <strong>Evidence first.</strong> Test with controlled experiments. <strong>Independent validation.</strong> Report results and limitations.</p>
    </section>
    <section class="about-en-selected">
      <div class="about-en-section-heading"><p class="page-kicker">SELECTED WORK</p></div>
      <div class="about-en-selected-links">
        <a href="{{ '/projects/reward-modeling-lab/' | relative_url }}">Reward Modeling Lab <span>↗</span></a>
        <a href="{{ '/projects/rewardlens/' | relative_url }}">RewardLens <span>↗</span></a>
        <a href="{{ '/projects/spatialmind/' | relative_url }}">SpatialMind <span>↗</span></a>
        <a href="{{ '/projects/enterprise-data-agent/' | relative_url }}">AI BA <span>↗</span></a>
      </div>
    </section>
    <footer class="about-en-footer"><span>Research discussions and technical collaboration welcome.</span><a href="{{ '/contact/' | relative_url }}">Get in touch →</a></footer>
  </div>
  <div class="about-zh-only">
<section class="content-section">
    <h2><span class="i18n i18n-zh">四个相互关联的研究方向</span><span class="i18n i18n-en">Four Interconnected Research Directions</span></h2>
    <p><span class="i18n i18n-zh">我的研究关注智能系统如何获得能力、适应物理世界、自主执行并持续改进，以及如何参与科学发现和 AI 技术创新。</span><span class="i18n i18n-en">My research explores how intelligent systems acquire capabilities, adapt to the physical world, act autonomously and improve, and contribute to scientific discovery and innovation in AI.</span></p>
    <div class="profile-directions">
      <div><h3>01. Foundation Models</h3><p>Pre-training · Post-training · Multimodal Foundation Models</p></div>
      <div><h3>02. Physical AI</h3><p>World Models · Vision-Language-Action Models (VLA)</p></div>
      <div><h3>03. Autonomous Agent Systems &amp; Recursive Self-Improvement</h3><p><span class="i18n i18n-zh">研究能够自主执行任务、评估结果并持续改进自身的智能体系统。</span><span class="i18n i18n-en">Intelligent agent systems that execute tasks, evaluate outcomes, and improve themselves.</span></p></div>
      <div><h3>04. AI for Science &amp; AI for AI</h3><p><span class="i18n i18n-zh">聚焦生物医学与生物医药领域的科学发现，以及 AI 自主研究、原创思想与新技术创造。</span><span class="i18n i18n-en">Scientific discovery in biomedicine and pharmaceutical research, alongside AI that conducts research, generates original ideas, and creates new technologies.</span></p></div>
    </div>
    <p><a class="text-link" href="{{ '/research/' | relative_url }}"><span class="i18n i18n-zh">查看完整研究方向</span><span class="i18n i18n-en">Explore the research agenda</span> →</a></p>
  </section>
  <section class="content-section">
    <h2><span class="i18n i18n-zh">我怎样做项目</span><span class="i18n i18n-en">How I approach a project</span></h2>
    <p><span class="i18n i18n-zh">{{ profile.approach_zh }}</span><span class="i18n i18n-en">{{ profile.approach_en }}</span></p>
    <h3><span class="i18n i18n-zh">把设计放回具体任务</span><span class="i18n i18n-en">Let the task shape the design</span></h3>
    <p><span class="i18n i18n-zh">在 AI BA 中，模型负责理解问题与安排调查，程序负责受控查询和确定性计算。这样的分工来自一个具体要求：分析结论需要能追溯到一致的指标定义和数据。<a href="{{ '/projects/enterprise-data-agent/' | relative_url }}">查看 AI BA 的架构与取舍 →</a></span><span class="i18n i18n-en">In AI BA, the model interprets questions and plans investigations, while code handles governed queries and deterministic calculations. This division follows a concrete requirement: conclusions must trace back to consistent metric definitions and data. <a href="{{ '/projects/enterprise-data-agent/' | relative_url }}">Explore AI BA's architecture and decisions →</a></span></p>
    <h3><span class="i18n i18n-zh">继续追问结果为什么成立</span><span class="i18n i18n-en">Ask why a result holds</span></h3>
    <p><span class="i18n i18n-zh">Reward Modeling Lab 得到较高的偏好判断准确率后，我继续检查长度捷径：一个总选更长回答的规则得分更高。长度匹配、反长度挑战和整体排序，帮助我更准确地解释模型学到了什么。<a href="{{ '/projects/reward-modeling-lab/' | relative_url }}">查看实验与反思 →</a></span><span class="i18n i18n-en">After a high preference score in Reward Modeling Lab, I checked for length shortcuts: an always-pick-the-longer-answer rule scored even higher. Length-matched, reversed-length, and ranking evaluations helped clarify what the model had learned. <a href="{{ '/projects/reward-modeling-lab/' | relative_url }}">Read the experiments and reflections →</a></span></p>
  </section>
  <section class="content-section">
    <h2><span class="i18n i18n-zh">持续探索的问题</span><span class="i18n i18n-en">Questions I keep exploring</span></h2>
    <p><span class="i18n i18n-zh">评测得分接近的模型，面对关键证据变化时，会作出相似的判断吗？如果机器人记得的位置已经过时，它应该相信记忆，还是重新观察？我通过 <a href="{{ '/projects/rewardlens/' | relative_url }}">RewardLens</a> 与 <a href="{{ '/projects/spatialmind/' | relative_url }}">SpatialMind</a> 中的实验，逐步探索这些问题。</span><span class="i18n i18n-en">Do models with similar evaluation scores behave similarly when key evidence changes? When a robot's remembered location becomes outdated, should it trust its memory or look again? Experiments in <a href="{{ '/projects/rewardlens/' | relative_url }}">RewardLens</a> and <a href="{{ '/projects/spatialmind/' | relative_url }}">SpatialMind</a> help me explore these questions.</span></p>
  </section>
  <section class="content-section">
    <h2><span class="i18n i18n-zh">写作与交流</span><span class="i18n i18n-en">Writing and conversation</span></h2>
    <p><span class="i18n i18n-zh">项目之外，我把技术文章、源码阅读与学习记录整理在独立的<a href="{{ site.notes_url }}">知识星球 ↗</a>。欢迎带着一个工程问题、研究观察、合作想法或授课邀请来交流。</span><span class="i18n i18n-en">Beyond the projects, my technical writing, source-code reading, and learning notes live in a separate <a href="{{ site.notes_url }}">knowledge hub ↗</a>. I welcome engineering questions, research observations, collaboration ideas, and teaching invitations.</span></p>
    <a class="btn" href="{{ '/contact/' | relative_url }}"><span class="i18n i18n-zh">联系我</span><span class="i18n i18n-en">Get in touch</span></a>
  </section>
  </div>
</article>
