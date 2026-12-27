---
title: 隱私權政策
description: Prima Aestate LLC 網站、App 和 AI 功能的隱私權政策。
---

# 隱私權政策

::: info
本譯文僅供參考，如有歧異，以[英文版](/PrivacyPolicy)為準。
:::

**最後更新日期：2026 年 12 月 23 日**

本隱私權政策說明當你使用我們的網站（`https://www.primaaestate.cloud`）以及適用於 iOS、iPadOS、macOS、tvOS 和 Safari 延伸功能的軟體應用程式（合稱「本服務」）時，**Prima Aestate LLC**（「Prima Aestate」、「我們」）如何處理資訊。本服務包括 **Hello, Hero**、**Web Copilot**、**Cashier Desk**、**HelloRPG**、**Aestate**、**NoMedia**、**Console Mini**、**URL Editor Portable** 和 **JSON Tree**。

我們以輕巧和隱私優先為原則設計 App。我們不要求註冊帳號、不販售你的個人資訊，也不在 App 中嵌入第三方廣告 SDK。

## 1. 我們不收集的資訊

除非你主動寄送電子郵件向我們尋求支援，否則我們不會要求或收集你的姓名、電子郵件地址、電話號碼、實際地址或精確地理位置。我們大部分的工具功能和離線優先功能會將你的資料儲存在你的裝置本機上。

## 2. AI 功能與第三方處理

部分服務（包括 **Hello, Hero**、**Web Copilot**、**Cashier Desk** 和 **HelloRPG**）提供選用的人工智慧（「AI」）功能。

### 使用 AI 功能時傳輸的內容
當你主動叫用 AI 功能時，完成你的請求所需的內容會透過加密連線（TLS/HTTPS 或 WSS），經由我們的區域雲端中繼伺服器，傳輸至你的 App Store 地區所適用的第三方 AI 模型供應商：

- **中國大陸以外（全球）**：經由我們架設於美國的中繼伺服器傳送至 **Google LLC（Google Gemini API）**。
- **中國大陸**：經由我們架設於中國大陸的中繼伺服器傳送至 **Alibaba Cloud Model Studio — Tongyi Qianwen（通义千问大模型 / Qwen）**（大型語言模型備案編號：`ZheJiang-TongYiQianWen-20230901`）。

各 App 傳輸的內容包括：

- **Hello, Hero**：文字提示詞、語音訊息音訊輸入、所選或自訂的角色描述、對話脈絡、文字轉語音輸入，以及語音通話期間的即時語音音訊串流。
- **Web Copilot**：你的對話提示詞、由使用者觸發的網頁截圖，以及你明確選擇在 Safari 中分析或互動的目前網頁的文字或結構內容。未經你的操作，Web Copilot 不會在背景默默擷取或抓取網頁。
- **Cashier Desk**：文字提示詞、菜單／品項描述，以及你為取得 AI 協助或 AI 影像產生而提交的選用菜色參考照片。請避免在 AI 提示詞中包含顧客的敏感個人資料。
- **HelloRPG**：啟用 AI 聊天功能時的遊戲內對話提示詞。

### 伺服器端不記錄內容
我們的中繼伺服器在設計上避免記錄使用者內容。我們會從平台記錄中移除回應內文，且**不會**在我們的資料庫或作業記錄中儲存你的聊天訊息、語音音訊、網頁內容或 AI 產生的輸出。

### 第三方 AI 供應商的資料處理
- **Google Gemini API（全球）**：傳送至 Google Gemini API 的內容，由 Google LLC 依據 [Google 隱私權政策](https://policies.google.com/privacy)和 [Gemini API 附加服務條款](https://ai.google.dev/gemini-api/terms)，透過商業／付費 API 設定進行處理。
- **Alibaba Cloud Model Studio / Tongyi Qianwen（通义千问大模型，中國大陸）**：傳送至 Alibaba Cloud Model Studio（DashScope）的內容，由 Alibaba Cloud 依據 [Alibaba Cloud 法律聲明及隱私權政策](https://terms.aliyun.com)、[Alibaba Cloud Model Studio 相關協議](https://help.aliyun.com/document_detail/2711833.html)以及適用的中華人民共和國生成式 AI 法規，在中國大陸境內處理。

請避免向任何 AI 功能提交密碼、金融憑證、政府核發的身分證件號碼、病歷或第三方機密資訊。

## 3. App 完整性、使用點數與 App 內購買

為保護我們的 AI 中繼服務免遭濫用，並在不要求使用者帳號的情況下管理所購買的使用點數，我們的後端會儲存有限的技術和帳務記錄：

- **裝置完整性與匿名識別碼**：Apple App Attest / App Transaction 驗證資料，以及匿名、僅限該 App 範圍的安裝或帳號雜湊值。
- **區域路由與 Storefront 偵測**：我們的 App 透過 StoreKit 讀取你的 Apple App Store storefront（且僅在首次啟動時 StoreKit 尚未傳回 storefront 的情況下，讀取你裝置的系統地區設定），其用途嚴格限於將 AI 請求路由至適當的區域中繼伺服器（中國大陸或全球）。我們不會將此訊號用於廣告或跨 App 追蹤。
- **購買與點數帳本**：Apple App Store 交易識別碼、產品 ID、點數餘額、使用扣除量和防詐限制標記。中國大陸與全球的點數帳本分開儲存，不會跨區域共享或移轉。所有付款處理均完全由 Apple 負責；我們絕不會接收或儲存你的付款卡詳細資料。
- **最少量的作業記錄**：單行診斷記錄，僅包含 API 路由、HTTP 狀態碼、延遲時間、App 識別碼、安裝參照的單向 SHA-256 雜湊值和錯誤碼，不含 IP 位址、請求標頭或使用者內容。

## 4. 網站分析

我們的網站（`https://www.primaaestate.cloud`）使用 **Google Analytics 4** 衡量彙總流量和頁面瀏覽量（例如造訪的頁面、大致地區和瀏覽器類型）。你可以使用瀏覽器隱私權設定、內容阻擋器或 [Google Analytics 不透露資訊瀏覽器外掛程式](https://tools.google.com/dlpage/gaoptout)封鎖或選擇退出 Google Analytics。我們的原生 App 不使用 Google Analytics。

## 5. 支援通訊

如果你透過 [support@primaaestate.cloud](mailto:support@primaaestate.cloud) 與我們聯絡，我們僅會使用你的電子郵件地址和訊息來回覆你的詢問並提供技術支援。

## 6. 資料保留與刪除

- **AI 內容**：不儲存於我們的伺服器；僅為產生回應而暫時傳輸。本機對話記錄或產生的素材會保留在你的裝置上，直到你刪除它們或解除安裝 App。
- **帳務與點數記錄**：在為維護你的點數餘額、防範詐欺以及遵守稅務、會計或法律義務而合理必要的期間內予以保留。
- **刪除要求**：如要要求刪除支援電子郵件，或與你的裝置或 App Store 交易相關的伺服器端帳務／帳號記錄，請聯絡 [support@primaaestate.cloud](mailto:support@primaaestate.cloud)。

## 7. 國際資料傳輸

對於中國大陸以外的使用者，我們的中繼伺服器和 Google 的 AI 基礎架構可能在美國及你居住國以外的其他司法管轄區處理資料。對於中國大陸的使用者，AI 推論請求會路由至我們的中國大陸中繼伺服器和 Alibaba Cloud 的境內基礎架構。在適用法律要求的情況下，我們依靠適當的保護措施以及與服務供應商之間的合約條款。

## 8. 你的隱私權利

視你的居住地而定（包括歐洲經濟區、英國、瑞士，或美國加州及其他州），你可能有權存取、更正、刪除或限制處理我們所持有的你的個人資訊，或透過停止使用 AI 功能來撤回對日後 AI 處理的同意。我們不會依加州法律（CCPA/CPRA）所定義的方式，為跨情境行為廣告而「販售」或「分享」個人資訊。如要行使任何隱私權利，請寄送電子郵件至 [support@primaaestate.cloud](mailto:support@primaaestate.cloud)。

## 9. 兒童隱私權

本服務並非以未滿 13 歲（或你所在司法管轄區中較高的數位同意最低年齡）的兒童為對象，我們也不會在知情的情況下收集兒童的個人資訊。如果你認為有兒童向我們提供了個人資訊，請聯絡我們，以便我們刪除。

## 10. 本政策的變更

我們可能不時更新本隱私權政策，以反映本服務或法律要求的變更。我們會在本頁面發布更新後的政策，並修訂上方的「最後更新日期」。

## 11. 聯絡我們

**Prima Aestate LLC**  
電子郵件：[support@primaaestate.cloud](mailto:support@primaaestate.cloud)  
網站：[https://www.primaaestate.cloud](https://www.primaaestate.cloud)

*變更記錄：2025 年 4 月 8 日發布。2026 年 12 月 21 日更新，詳述 AI 處理、第三方服務、帳務記錄和網站分析。2026 年 12 月 23 日更新，載明透過 Alibaba Cloud Model Studio（Qwen）進行的中國大陸區域 AI 路由。*
