---
title: Grok Bot：你睡觉的时候，它还在干活
pubDate: 2026-12-11
categories: AI
tags: ["AI", "工具"]
image:
  url: ""
  alt: ""
author: "Clarence.C"
description: "Grok Bot 部署在云端。你离开电脑，它还能继续干活，并把完成的工作成果交回来。"
---

### Grok Bot 是什么

最先提出 Grok Bot 这个概念的，是 Cursor 工程师 Lauren Tan @poteto，又人称土豆姐。![土豆姐](./grok-bot/poteto.png)（这又使我对土豆姐崇拜多了几分。）她发现已有产品的 Bug 太多，自己不睡觉都没办法完成这巨量的功能修复，于是就出现了一个想法：做一个可以长期不 down 机的 AI teammate，当作在线分身，在她睡觉的时候也可以永不停歇地检查问题、修复问题。后来 xAI 将 Bot 描述为真正为你完成工作的 AI 队友——它们可以登录你的工具，像你一样使用这些工具，并带着完成的工作成果回来。再往后，真正卡住流程进度的，或许就只能是人类了。

### Grok Bot 内核

Grok Bot 其实就是一个部署在云端的 Agent Bot。你可以直接通过 App 或 Client 来访问这个 AI 同事。之所以称为 Agent Bot，是因为 Agent 该有的属性它也有。下面我们来对比一下 Agent 和 Grok Bot 的一些特性区别：

#### Agent 的 Harness 特性

- <b>Agent.md</b> Agent 会有自己的记忆体系，研发人员可以直接编写。Grok Bot 会把这部分直接隐藏，交由 Bot 自己管理。你可以问他口味，来翻看大概的 Agent.md。
- <b>Tools</b> 全部内置化。
- <b>Skills、MCP</b> 可以通过应用市场插件，或者录视频，以及技术人员最熟悉的 Markdown 来制作 Skills。
- <b>RunTime、Privacy、Security</b> 全部隐藏，用户基本接触不了，操作也更简化了。

#### Grok Bot 特有的特性

- <b>持久化运行</b> 由于每个 Bot 都在独立的云部署环境里运行，所以你离开了电脑，也可以随时把 Bot 拉起来，让它继续在云端工作，并持续交付资料。
- <b>团队协作，而非单一智能体</b> Bot 可以建立多个单一职责的角色，协作来完成任务。Bot 之间可以相互通信，还可以拉进群聊，一起来同步资信、读取资料。这就很考你的任务职责划分，和技术人说的 Agent 编排能力很像了。
- <b>可持久化记忆</b> 你和 Bot 的聊天内容会永久留在当前这个 Bot 上，不会像本地 Agent 一样，新建一个 Session 就会变化。
- <b>学习你的工作流程</b> 可以向 Grok Bot 提供操作流程指引，它们会根据你提供的流程，执行重复操作。
- <b>纯界面操作</b> 对于非技术人员，点点界面、聊聊天，就可以处理相当技术的内容，甚至都不需要接触 API 接口、编写一行代码，就可以统计数据、走流程、接入客服等功能。

![Grok Bot 特有的特性](./grok-bot/unique-traits.png)

之前我想过一个问题：Grok Bot 底层也是 LLM，可它几乎封装到看不到底层有 LLM。虽然说现有模型基本够用，但底部用的是哪一款呢？查了一圈 Grok 的网站，也没明说用的是哪一个，只是说会基于地区的不同，使用不同的模型。最后我通过一个比较偏门的方法，

![grok-4.6](./grok-bot/grok-4.6.jpeg)

[用指纹来评估](https://t.co/fAcxC31rZP)

检测出我当前使用的模型是 Grok-4.6 哈。不过结果仅作参考，或者可以研究一下其它更有趣、更稳的方法来检测。

### Grok Bot 的使用场景

Grok Bot 又被形容为无边界的 Bot，因为它可以直接接通网络，打通邮件、信息、日历、项目进度等多个程序里的内容。那么这种智能 Bot 可以接入到什么地方呢？

![MarketPlace](./grok-bot/bot-marketplace.png)

在 Grok Bot 的 MarketPlace 里，就可以看到现成的、各种各样的 Bot 模版，有项目经理、市场营销、邮件管理师、法律顾问、财务总监，各式各样的角色。

![X收集资料](./grok-bot/x-infomation.png)

图来源于 [Grok Bot 从0到1保姆教程：装好、建 Bot、拉群干活，一篇讲完](https://developer.cloud.tencent.com/article/2757514?policyId=1004)

甚至可以用来连接 X 收集资料，也可以接入到工作中，汇总你这周的工作，定期写周报。

![最新资讯](./grok-bot/hack-week.png)

比如像我就建立了一个每周最新科技资讯 Bot。它每周会总结这周科技界的新闻信息，定时发给我，让我可以快速跟上最新资讯。我们可以利用这种 Bot，来成为我们打通各业务模块的粘合剂，快速整理资料与文档，充分发挥大家的创意和行动，落到工作流里，或者用来提升效率、创造价值，也落到生活中。

在 8 月左右、Agent 特别火的那一周多的时间里，Meta Muse、Manus Cue 以及 OpenAI Dots 都发布了。我们可以对比一下他们的区别。

![四款个人 Agent 对比](./grok-bot/bot_compare.png)

图来源于 [Grok Bot 从0到1保姆教程：装好、建 Bot、拉群干活，一篇讲完](https://developer.cloud.tencent.com/article/2757514?policyId=1004)

### 全文总结

Grok Bot 这个概念，是 Cursor 工程师 Lauren Tan @poteto（土豆姐）先提出来的。她看到产品 Bug 太多，自己不睡觉也修不完，就想做一个长期不 down 机的 AI teammate，在她睡觉的时候继续查问题、修问题。xAI 后来把 Bot 描述成真正为你完成工作的 AI 队友：登录你的工具，像你一样使用这些工具，再把完成的成果带回来。再往后，真正卡住流程的，或许就只剩人类。

它其实是部署在云端的 Agent Bot，用 App 或 Client 就能访问。Agent 的 Harness 里，Agent.md 交给 Bot 自己管，Tools 全部内置，Skills 和 MCP 可以用应用市场插件、录视频或 Markdown 来做，RunTime、Privacy、Security 则藏起来，用户基本接触不到。它另外有五样：人离开电脑，云上还在跑，并且持续交资料；可以建多个单一职责的角色，Bot 之间能通信、能拉群，一起来同步资信、读取资料；聊天会留在当前这个 Bot 上，不会因为新建 Session 就变化；你把操作流程给它，它按流程做重复的事；非技术人员点界面、聊天，就能统计数据、走流程、接入客服，不用碰 API，也不用写代码。底层是哪一款模型，Grok 网站没明说，只说不同地区用不同模型。我用指纹法测下来，当前是 Grok-4.6，结果只供参考。

它也被说成无边界的 Bot，能接通网络，打通邮件、信息、日历和项目进度。MarketPlace 里有项目经理、市场营销、邮件管理师、法律顾问、财务总监这些现成模版，也可以连上 X 收资料，或者把一周的工作汇总成周报。我自己建了一个每周科技资讯 Bot，每周把科技新闻总结好发过来。这种 Bot 可以当各业务模块的粘合剂，用来整理资料和文档，把创意和行动落到工作流、效率和生活里。8 月 Agent 特别火的那一周多，Meta Muse、Manus Cue 和 OpenAI Dots 都发布了，文里对比了他们的区别。

#### 参考资料

- [Grok Bot vs. ChatGPT Work：哪个智能体 AI 工作团队更胜一筹？](https://www.eigent.ai/zh-CN/blog/grok-bot-vs-chatgpt-work)
- [马斯克造了个 AI 牛马：登录账号替你干活，但也是最没边界感的 AI](https://www.ifanr.com/1679235)
- [Grok Bot 技术架构拆解：四个支柱撑起一个会干活的AI队友](https://zhuanlan.zhihu.com/p/2074916866833781846)
- [让 AI 在云端替你打工！揭秘 xAI Grok Bot 的 4 大底层架构与 6 个高阶自动化工作流](https://blog.6yuwei.com/zh-cn/2026/08/28/grok-bot-cloud-vm-autonomous-agent-guide/)
- [Grok Bot 从0到1保姆教程：装好、建 Bot、拉群干活，一篇讲完](https://developer.cloud.tencent.com/article/2757514?policyId=1004)
