---
title: 隐私政策
description: Prima Aestate LLC 网站、App 和 AI 功能的隐私政策。
---

# 隐私政策

::: info
本页为供参考的译文，以[英文版](/PrivacyPolicy)为准。
:::

**最后更新日期：2026 年 12 月 23 日**

本隐私政策说明 **Prima Aestate LLC**（“Prima Aestate”“我们”或“我们的”）在你使用我们的网站（`https://www.primaaestate.cloud`）以及我们在 iOS、iPadOS、macOS、tvOS 和 Safari 浏览器扩展上的软件应用（统称“服务”）时如何处理信息，包括 **Hello, Hero**、**Web Copilot**、**Cashier Desk**、**HelloRPG**、**Aestate**、**NoMedia**、**Console Mini**、**URL Editor Portable** 和 **JSON Tree**。

我们的 App 以轻量和隐私优先为设计原则。我们不要求注册账户，不出售你的个人信息，也不在 App 中嵌入第三方广告 SDK。

## 1. 我们不收集的信息

除非你自愿发送电子邮件向我们寻求支持，否则我们不会询问或收集你的姓名、电子邮件地址、电话号码、实际地址或精确地理位置。我们的大多数实用工具和离线优先功能将你的数据存储在你的设备本地。

## 2. AI 功能与第三方处理

部分服务（包括 **Hello, Hero**、**Web Copilot**、**Cashier Desk** 和 **HelloRPG**）提供可选的人工智能（“AI”）功能。

### 使用 AI 功能时传输的内容
当你主动调用某项 AI 功能时，完成你的请求所需的内容会通过加密连接（TLS/HTTPS 或 WSS），经由我们的区域云中继服务器，传输至与你的 App Store 地区相适用的第三方 AI 模型提供商：

- **中国大陆以外（全球）**：经由我们托管于美国的中继服务器路由至 **Google LLC (Google Gemini API)**。
- **中国大陆**：经由我们托管于中国大陆的中继服务器路由至**阿里云百炼 — 通义千问（通义千问大模型 / Qwen）**（大模型备案号：`ZheJiang-TongYiQianWen-20230901`）。

各 App 传输的内容包括：

- **Hello, Hero**：文本提示、语音消息音频输入、所选或自定义的角色描述、对话上下文、文字转语音输入，以及语音通话期间的实时语音音频流。
- **Web Copilot**：你的对话提示、由用户触发的网页截屏，以及你明确选择在 Safari 浏览器中分析或交互的当前网页的文本或结构内容。未经你的操作，Web Copilot 不会在后台静默抓取或捕获页面。
- **Cashier Desk**：你为获得 AI 协助或 AI 图像生成而提交的文本提示、菜单/菜品描述，以及可选的菜品参考照片。请避免在 AI 提示中包含敏感的顾客个人数据。
- **HelloRPG**：启用 AI 聊天功能时的游戏内对话提示。

### 服务器端不记录内容
我们的中继服务器在设计上避免记录用户内容。我们会从平台日志中剥离响应正文，并且**不会**将你的聊天消息、语音音频、网页内容或 AI 生成的输出**存储**在我们的数据库或运行日志中。

### 第三方 AI 提供商的数据处理
- **Google Gemini API（全球）**：发送至 Google Gemini API 的内容由 Google LLC 依据 [Google 隐私权政策](https://policies.google.com/privacy)和 [Gemini API 附加服务条款](https://ai.google.dev/gemini-api/terms)，通过商业/付费 API 配置进行处理。
- **阿里云百炼 / 通义千问（通义千问大模型，中国大陆）**：发送至阿里云百炼 (DashScope) 的内容由阿里云在中国大陆境内依据[阿里云法律声明与隐私政策](https://terms.aliyun.com)、[阿里云百炼相关协议](https://help.aliyun.com/document_detail/2711833.html)以及适用的中华人民共和国生成式人工智能法规进行处理。

请避免向任何 AI 功能提交密码、金融凭证、政府签发的身份证件号码、医疗记录或第三方机密信息。

## 3. App 完整性、使用点数与 App 内购买项目

为保护我们的 AI 中继免遭滥用，并在不要求用户账户的情况下管理已购买的使用点数，我们的后端会存储有限的技术和账单记录：

- **设备完整性与匿名标识符**：Apple App Attest / App Transaction 验证数据，以及限定于本 App 的匿名安装或账户哈希值。
- **区域路由与 Storefront 检测**：我们的 App 通过 StoreKit 读取你的 Apple App Store 店面地区（仅当首次启动时 StoreKit 尚未返回店面地区时，才读取你设备的系统地区设置），且严格仅用于将 AI 请求路由至相应的区域中继（中国大陆或全球）。我们不将此信号用于广告或跨 App 跟踪。
- **购买与点数账本**：Apple App Store 交易标识符、产品 ID、点数余额、用量扣减和反欺诈限制标记。中国大陆与全球的点数账本独立存储，不会跨区域共享或转移。所有付款均由 Apple 独家处理；我们从不接收或存储你的支付卡详细信息。
- **最少量的运行日志**：单行诊断记录，仅包含 API 路由、HTTP 状态码、延迟、App 标识符、安装引用的单向 SHA-256 哈希值和错误代码，不含 IP 地址、请求标头或用户内容。

## 4. 网站分析

我们的网站（`https://www.primaaestate.cloud`）使用 **Google Analytics 4** 衡量汇总流量和页面浏览量（例如访问过的页面、大致地区和浏览器类型）。你可以使用浏览器隐私设置、内容拦截器或 [Google Analytics（分析）停用浏览器插件](https://tools.google.com/dlpage/gaoptout)来阻止或停用 Google Analytics。我们的原生 App 不使用 Google Analytics。

## 5. 支持沟通

如果你通过 [support@primaaestate.cloud](mailto:support@primaaestate.cloud) 联系我们，我们仅将你的电子邮件地址和邮件内容用于回复你的咨询并提供技术支持。

## 6. 数据保留与删除

- **AI 内容**：不存储在我们的服务器上；仅为生成回复而临时传输。本地对话历史记录或生成的素材会保留在你的设备上，直至你将其删除或卸载 App。
- **账单与点数记录**：在维护你的点数余额、防止欺诈以及遵守税务、会计或法律义务所合理必要的期限内保留。
- **删除请求**：如需请求删除支持邮件，或与你的设备或 App Store 交易相关的服务器端账单/账户记录，请联系 [support@primaaestate.cloud](mailto:support@primaaestate.cloud)。

## 7. 国际数据传输

对于中国大陆以外的用户，我们的中继服务器和 Google 的 AI 基础设施可能在美国及你居住国家/地区以外的其他司法管辖区处理数据。对于中国大陆用户，AI 推理请求会路由至我们的中国大陆中继和阿里云的境内基础设施。在适用法律要求的情况下，我们依靠适当的保障措施以及与服务提供商订立的合同条款。

## 8. 你的隐私权利

根据你的居住地（包括欧洲经济区、英国、瑞士，或美国加利福尼亚州及其他各州），你可能有权访问、更正、删除或限制处理我们持有的关于你的个人信息，或通过停止使用 AI 功能来撤回对今后 AI 处理的同意。我们不会为加利福尼亚州法律 (CCPA/CPRA) 所定义的跨情境行为广告而“出售”或“共享”个人信息。如需行使任何隐私权利，请发送电子邮件至 [support@primaaestate.cloud](mailto:support@primaaestate.cloud)。

## 9. 儿童隐私

我们的服务并非面向 13 岁以下（或你所在司法管辖区规定的更高的数字服务最低同意年龄以下）的儿童，我们不会在知情的情况下收集儿童的个人信息。如果你认为某位儿童向我们提供了个人信息，请联系我们，以便我们将其删除。

## 10. 本政策的变更

我们可能会不时更新本隐私政策，以反映服务或法律要求的变化。我们会在本页面发布更新后的政策，并修订上方的“最后更新日期”。

## 11. 联系我们

**Prima Aestate LLC**  
电子邮件：[support@primaaestate.cloud](mailto:support@primaaestate.cloud)  
网站：[https://www.primaaestate.cloud](https://www.primaaestate.cloud)

*变更历史：2025 年 4 月 8 日发布。2026 年 12 月 21 日更新，详细说明 AI 处理、第三方服务、账单记录和网站分析。2026 年 12 月 23 日更新，记录通过阿里云百炼 (Qwen) 进行的中国大陆区域 AI 路由。*
