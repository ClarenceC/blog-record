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

Grok Bot 其实就是一个部署在云端的 Agent Bot 的虚拟机。

![云端电脑](./grok-bot/bot-cloud-computer.png)

<p class="img-credit">图片来源 <cite><a href="https://www.datacamp.com/zh/tutorial/grok-bot-tutorial">grok-bot-tutorial</a></cite></p>

我查询了大概配置：

#### 1. 云端电脑配置

| 项目 | 配置详情 |
| --- | --- |
| 操作系统 | Debian GNU/Linux 13 (trixie)，x86_64 |
| 内核版本 | 6.12.115+ |
| CPU | 8 核 |
| 内存 | 15 GiB（当前可用约 14 GiB） |
| 系统盘 (`/`) | 128 GB（可用 122 GB） |
| 工作盘 (`/workspace`) | 125 GB（可用 118 GB） |
| 图形桌面 | 1280×800（各 Bot 独立桌面窗口） |
| 共享与持久化 | 名下所有 Bot 共享硬盘、已装软件与浏览器登录态；长期文件放 `/workspace` 普通目录，避开 `dist`、`build`、`out`、`coverage`、`target`、`.cache` 等缓存目录 |

#### 2. 预装环境与常用工具

| 类别 | 工具与版本 |
| --- | --- |
| Python | `python3` 3.13.5、`uv` 0.13.8 |
| Node / JS | `node` v24.24.0、`npm` 11.21.2、`pnpm` 10.34.10、`bun` 1.4.4 |
| 开发与命令行 | `git` 2.47.3、`gh` 2.105.0、`curl` 8.14.1、`jq` 1.7、`rg` 14.1.1 |
| 浏览器 | `google-chrome` 157 |
| 媒体与文档 | `ffmpeg` 7.1.6、`libreoffice` 26.8.3.1、`pdftotext` |
| 扩展能力 | 缺少的工具或依赖可按需直接安装 |

#### 3. 基础能力

| 能力 | 说明 |
| --- | --- |
| 硬盘与文件 | 读写、搜索、批量处理云端文件；生成或转换 PDF、表格、文档、音视频；经批准可读写本地电脑文件或双向传输 |
| 终端与代码 | 运行命令行、编写执行脚本、数据分析、启动本地服务、仓库代码修改与提 PR |
| 浏览器与桌面 | 操作网页、填表、上传下载、截图，共享持久登录态 |
| 联网与内置服务 | 网页搜索与抓取、商品比价、地图/餐厅、航班/酒店/租车/天气、图片与视频生成、可交互网页、定时/事件自动任务 |
| 设备协同 | 经授权可读写 Mac / 手机日历、提醒、备忘录、邮件、通讯录、信息（iMessage） |

#### 4. 已安装插件

| 插件 | 状态 |
| --- | --- |
| 你所安装的插件 | 已完成 |

那问题来了，如果建多个 Bot 是否会开多台云电脑呢？答案是否定的，如果多个 Bot 也是会在你同一个电脑下运行，如果多个 Bot 同时运行，会影响相互之间的性能，意味着同一个帐户体系只会开一个云电脑供你使用并且会共享流量池，官方大概写了一下极限大概建 Bot 数量，是 50 左右，所以合理运用 Bot 才是硬道理。
而使用端你可以直接通过 App 或 Client 来访问控制 Agent 已达到控制云电脑的目的。之所以称为 Agent Bot，是因为 Agent 原理该有的属性它也有。下面我们来对比一下 Agent 和 Grok Bot 的一些特性区别：

#### Agent 的 Harness 特性

- **Agent.md** Agent 会有自己的记忆体系，研发人员可以直接编写。Grok Bot 会把这部分直接隐藏，交由 Bot 自己管理。你可以问他口味，来翻看大概的 Agent.md。
- **Tools** 全部内置化。
- **Skills、MCP** 可以通过应用市场插件，或者录视频，以及技术人员最熟悉的 Markdown 来制作 Skills。
- **RunTime、Privacy、Security** 全部隐藏，用户基本接触不了，操作也更简化了。

#### Grok Bot 特有的特性

- **持久化运行** 由于每个 Bot 都在独立的云部署环境里运行，所以你离开了电脑，也可以随时把 Bot 拉起来，让它继续在云端工作，并持续交付资料。
- **团队协作，而非单一智能体** Bot 可以建立多个单一职责的角色，协作来完成任务。Bot 之间可以相互通信，还可以拉进群聊，一起来同步资信、读取资料。这就很考你的任务职责划分，和技术人说的 Agent 编排能力很像了。
- **可持久化记忆** 你和 Bot 的聊天内容会永久留在当前这个 Bot 上，不会像本地 Agent 一样，新建一个 Session 就会变化。
- **学习你的工作流程** 可以向 Grok Bot 提供操作流程指引，它们会根据你提供的流程，执行重复操作。
- **纯界面操作** 对于非技术人员，点点界面、聊聊天，就可以处理相当技术的内容，甚至都不需要接触 API 接口、编写一行代码，就可以统计数据、走流程、接入客服等功能。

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

<p class="img-credit">图片来源 <cite><a href="https://developer.cloud.tencent.com/article/2757514?policyId=1004">Grok Bot 从0到1保姆教程：装好、建 Bot、拉群干活，一篇讲完</a></cite></p>

甚至可以用来连接 X 收集资料，也可以接入到工作中，汇总你这周的工作，定期写周报。

![最新资讯](./grok-bot/hack-week.png)

比如像我就建立了一个每周最新科技资讯 Bot。它每周会总结这周科技界的新闻信息，定时发给我，让我可以快速跟上最新资讯。我们可以利用这种 Bot，来成为我们打通各业务模块的粘合剂，快速整理资料与文档，充分发挥大家的创意和行动，落到工作流里，或者用来提升效率、创造价值，也落到生活中。

在 8 月左右、Agent 特别火的那一周多的时间里，Meta Muse、Manus Cue 以及 OpenAI Dots 都发布了。我们可以对比一下他们的区别。

![四款个人 Agent 对比](./grok-bot/bot_compare.png)

<p class="img-credit">图片来源 <cite><a href="https://developer.cloud.tencent.com/article/2757514?policyId=1004">Grok Bot 从0到1保姆教程：装好、建 Bot、拉群干活，一篇讲完</a></cite></p>

### 总结

Grok Bot 是一个很棒的 Agent Bot，可以在你身边没有台式设备的情况下继续工作和交付，并且是遵循 Agent 设计，没边界的运作方式，值得大家挖掘挖掘怎样更好地运用起来。

#### 参考资料

- [Grok Bot vs. ChatGPT Work：哪个智能体 AI 工作团队更胜一筹？](https://www.eigent.ai/zh-CN/blog/grok-bot-vs-chatgpt-work)
- [马斯克造了个 AI 牛马：登录账号替你干活，但也是最没边界感的 AI](https://www.ifanr.com/1679235)
- [Grok Bot 技术架构拆解：四个支柱撑起一个会干活的AI队友](https://zhuanlan.zhihu.com/p/2074916866833781846)
- [让 AI 在云端替你打工！揭秘 xAI Grok Bot 的 4 大底层架构与 6 个高阶自动化工作流](https://blog.6yuwei.com/zh-cn/2026/08/28/grok-bot-cloud-vm-autonomous-agent-guide/)
- [Grok Bot 从0到1保姆教程：装好、建 Bot、拉群干活，一篇讲完](https://developer.cloud.tencent.com/article/2757514?policyId=1004)
- [grok-bot-tutorial](https://www.datacamp.com/zh/tutorial/grok-bot-tutorial)
