# kiss-rules

收录并生成用于 [KISS-Translator](https://github.com/fishjar/kiss-translator) 的订阅规则。

如果需求某个未收录网站的规则，请提交 [issues](https://github.com/fishjar/kiss-webfixer/issues/new/choose)。

## 规则写法

站点规则使用 `://域名/`，例如 `://github.com/`，避免路径中的 `github.com` 误匹配。带路径写为 `://go.dev/doc/`，子域名通配写为 `://*.notion.site/`；多个站点用逗号分隔并逐项限定。已有明确协议限制的规则保留协议，例如 `https://x.com/`。`/show_bug.cgi` 等有意跨站匹配的路径规则保持原样。

匹配引擎仍按整个 URL 模糊匹配，因此嵌套的完整 URL 仍可能命中。订阅更新后需刷新网页；规则匹配字符串变更后，之前禁用的对应规则可能需要重新禁用。

## 订阅地址

- [默认全局] https://fishjar.github.io/kiss-rules/kiss-rules.json
- [默认开启] https://fishjar.github.io/kiss-rules/kiss-rules-on.json
- [默认关闭] https://fishjar.github.io/kiss-rules/kiss-rules-off.json

## 更新訂閱後，仍有部分內容沒翻譯怎麼辦？

以 X 長文為例，如果一般貼文能翻譯，但長文正文沒有譯文，可以依序檢查以下項目。

1. 更新訂閱並重新載入文章頁面。使用 v2 規則時，可在[預設訂閱](https://fishjar.github.io/kiss-rules/kiss-rules_v2.json)中搜尋 `https://x.com/`，查看最新的 `selector`。
2. 開啟網站規則編輯器，檢查目標元素選擇器。如果有個人規則，先備份，再與訂閱規則比對，確認選擇器能選取正文段落。
3. 使用「選取元素」選取正文中的一個段落，預覽翻譯結果。確認正文已有譯文且沒有重複翻譯後，再儲存變更。
