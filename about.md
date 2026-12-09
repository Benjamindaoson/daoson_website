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
  <header class="portfolio-page-header about-zh-header">
    <p class="page-kicker"><span class="i18n i18n-zh">关于我</span><span class="i18n i18n-en">ABOUT</span></p>
    <h1>{{ profile.display_name }} <span class="about-english-name">{{ profile.name_zh }}</span></h1>
    <p class="page-lead"><span class="i18n i18n-zh">{{ profile.summary_zh }}</span><span class="i18n i18n-en">{{ profile.summary_en }}</span></p>
    <p><span class="i18n i18n-zh">这个网站收录项目的完整过程：问题怎么定义，为什么这样设计，做出了什么，以及实验结果说明了什么。</span><span class="i18n i18n-en">This site documents the full story behind each project: how I frame the problem, why I choose a design, what I build, and what the experiments show.</span></p>
    <div class="page-actions"><a class="btn" href="{{ '/projects/' | relative_url }}"><span class="i18n i18n-zh">查看作品与研究</span><span class="i18n i18n-en">Explore the work</span></a><a class="text-link" href="{{ site.notes_url }}"><span class="i18n i18n-zh">阅读我的笔记</span><span class="i18n i18n-en">Read my notes</span> ↗</a></div>
  </header>
  <header class="about-en-hero">
    <div class="about-en-identity">
      <p class="page-kicker">ABOUT / RESEARCH &amp; ENGINEERING</p>
      <h1>Benjamin Taoson</h1>
      <p class="about-en-position">AI Researcher &amp; Engineer</p>
      <p class="about-en-intro">I work on learning systems, autonomous agents, and intelligence in the physical world. I am also interested in how AI can contribute to biomedical discovery—and how AI can become a more capable researcher in its own right.</p>
      <div class="about-en-links">
        <a href="{{ '/research/' | relative_url }}">Research directions <span aria-hidden="true">→</span></a>
        <a href="{{ '/projects/' | relative_url }}">Selected projects <span aria-hidden="true">→</span></a>
      </div>
    </div>
    <aside class="about-en-focus">
      <p class="page-kicker">CURRENT RESEARCH SCOPE</p>
      <div><strong>Foundation Models</strong><span>Pre-training · Post-training · Multimodal</span></div>
      <div><strong>Physical AI</strong><span>World Models · VLA</span></div>
      <div><strong>Autonomous Agent Systems</strong><span>Recursive Self-Improvement</span></div>
      <div><strong>AI for Science &amp; AI for AI</strong><span>Biomedical discovery · Original AI research</span></div>
    </aside>
  </header>
  <div class="about-en-only">
    <section class="about-en-method">
      <div class="about-en-section-heading">
        <p class="page-kicker">HOW I APPROACH RESEARCH</p>
        <h2>From a clear question to defensible evidence.</h2>
      </div>
      <div class="about-en-method-grid">
        <article><span class="about-en-number">01</span><h3>Frame the problem</h3><p>Identify the unresolved question and understand what existing methods already establish before choosing a technique.</p></article>
        <article><span class="about-en-number">02</span><h3>Test the mechanism</h3><p>Design controlled experiments, meaningful baselines, and ablations that can distinguish a real effect from an attractive explanation.</p></article>
        <article><span class="about-en-number">03</span><h3>Report the limits</h3><p>Keep results tied to their data, settings, and evaluation conditions. Separate implemented work from validated findings.</p></article>
      </div>
    </section>

    <section class="about-en-work">
      <div class="about-en-section-heading">
        <p class="page-kicker">SELECTED WORK</p>
        <h2>Research questions, tested through real systems.</h2>
      </div>
      <div class="about-en-work-list">
        <a href="{{ '/projects/reward-modeling-lab/' | relative_url }}"><span class="about-en-work-domain">FOUNDATION MODELS</span><strong>Reward Modeling Lab</strong><span class="about-en-work-desc">Post-training, preference evaluation, and shortcut analysis.</span><span class="about-en-arrow">↗</span></a>
        <a href="{{ '/projects/rewardlens/' | relative_url }}"><span class="about-en-work-domain">MULTIMODAL LEARNING</span><strong>RewardLens</strong><span class="about-en-work-desc">Controlled visual interventions to examine model behavior.</span><span class="about-en-arrow">↗</span></a>
        <a href="{{ '/projects/spatialmind/' | relative_url }}"><span class="about-en-work-domain">PHYSICAL AI</span><strong>SpatialMind</strong><span class="about-en-work-desc">Spatial memory, robot search, and decision-making in simulation.</span><span class="about-en-arrow">↗</span></a>
        <a href="{{ '/projects/enterprise-data-agent/' | relative_url }}"><span class="about-en-work-domain">AGENT SYSTEMS</span><strong>AI BA · Business Analytics</strong><span class="about-en-work-desc">An evidence-grounded workflow for business investigation.</span><span class="about-en-arrow">↗</span></a>
      </div>
    </section>

    <section class="about-en-collab">
      <div><p class="page-kicker">CONTACT</p><h2>Have a research question or a problem worth investigating?</h2><p>I welcome thoughtful research discussions and technical collaborations.</p></div>
      <a class="about-en-contact-link" href="{{ '/contact/' | relative_url }}">Get in touch <span aria-hidden="true">→</span></a>
    </section>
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
