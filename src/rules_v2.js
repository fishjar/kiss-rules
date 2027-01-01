const GLOBAL_KEY = "*";

const DEFAULT_RULE = {
  pattern: "", // 匹配网址
  selector: "", // 选择器
  keepSelector: "", // 保留元素选择器
  terms: "", // 专业术语
  aiTerms: "", // AI专业术语
  apiSlug: GLOBAL_KEY, // 翻译服务
  fromLang: GLOBAL_KEY, // 源语言
  toLang: GLOBAL_KEY, // 目标语言
  textStyle: GLOBAL_KEY, // 译文样式
  transOpen: GLOBAL_KEY, // 开启翻译
  // bgColor: "", // 译文颜色 (作废)
  // textDiyStyle: "", // 自定义译文样式 (作废)
  textExtStyle: "", // 译文附加样式
  termsStyle: "", // 专业术语样式
  highlightStyle: "", // 高亮词汇样式
  selectStyle: "", // 选择器节点样式
  parentStyle: "", // 选择器父节点样式
  grandStyle: "", // 选择器父节点样式
  injectJs: "", // 注入JS
  injectCss: "", // 注入CSS (作废)
  transOnly: GLOBAL_KEY, // 是否仅显示译文
  // transTiming: GLOBAL_KEY, // 翻译时机/鼠标悬停翻译  (暂时作废)
  transTag: GLOBAL_KEY, // 译文元素标签
  transTitle: GLOBAL_KEY, // 是否同时翻译页面标题
  // transSelected: GLOBAL_KEY, // 是否启用划词翻译 (移回setting)
  // detectRemote: GLOBAL_KEY, // 是否使用远程语言检测 (移回setting)
  // skipLangs: [], // 不翻译的语言 (移回setting)
  // fixerSelector: "", // 修复函数选择器 (暂时作废)
  // fixerFunc: GLOBAL_KEY, // 修复函数 (暂时作废)
  transStartHook: "", // 钩子函数
  transEndHook: "", // 钩子函数
  // transRemoveHook: "", // 钩子函数 (暂时作废)
  autoScan: GLOBAL_KEY, // 是否自动识别文本节点
  hasRichText: GLOBAL_KEY, // 是否启用富文本翻译
  hasShadowroot: GLOBAL_KEY, // 是否包含shadowroot
  rootsSelector: "", // 翻译范围选择器
  ignoreSelector: "", // 不翻译的选择器
  splitParagraph: GLOBAL_KEY, // 切分段落
  splitLength: 0, // 切分段落长度
  highlightWords: GLOBAL_KEY, // 高亮词汇
};

const MOBALYTICS_READONLY_EDITOR =
  ".lexical-rich-text-content[data-lexical-editor=true][contenteditable=false]";
const MOBALYTICS_EDITOR = `section[data-widgetid] ${MOBALYTICS_READONLY_EDITOR}`;
const MOBALYTICS_SKIP =
  "form, [role=textbox], [contenteditable=true], [data-testid*=comment i], [data-testid*=account i], [data-testid*=profile i]";
const MOBALYTICS_COMMENTS = "[data-testid=comment-widget-general]";
const MOBALYTICS_BUILD_CONTENT = `:is(section[data-widgetid], ${MOBALYTICS_COMMENTS})`;
const MOBALYTICS_TAB = "section[data-widgetid] [role=tab]";
const MOBALYTICS_TAB_LABEL = ":is(div, span):not([aria-hidden=true])";
const MOBALYTICS_BUILD_BUTTONS = [
  `${MOBALYTICS_COMMENTS} button[type=button]:not(:has([contenteditable], input, textarea))`,
  "section[data-widgetid] button[type=button]:not([role=tab]):not(:has(img, input, textarea, [contenteditable], [data-socket-skill-slug], [data-socket-gem-slug])):not(.lexical-rich-text-content *)",
].join(", ");

const RULES_MAP = {
  // "www.google.com/search": {
  //   rootsSelector: `#rcnt`,
  // },
  "://en.wikipedia.org/": {
    ignoreSelector: `.button, code, footer, form, mark, pre, .mwe-math-element, .mw-editsection`,
  },
  "://news.ycombinator.com/": {
    selector: `p, .titleline, .commtext, .hn-item-title, .hn-comment-text, .hn-story-title`,
    keepSelector: `code, img, svg, pre, .sitebit`,
    ignoreSelector: `button, code, footer, form, header, mark, nav, pre, .reply`,
    autoScan: `false`,
  },
  "://twitter.com/, https://x.com/": {
    selector: `[data-testid='tweetText'], [data-testid='twitter-article-title'], [data-testid='UserDescription'], .text-body[dir='auto']:not(.block), .text-lead, .text-subtext1, .font-article`,
    keepSelector: `img, svg, a, span:has(> a)`,
    // ignoreSelector: `[data-testid='videoPlayer'], [data-testid^='tweetTextarea']`,
    // blockSelector: `div.contents:has(article)`,
    autoScan: `false`,
    // selectStyle: `-webkit-line-clamp: unset; max-height: none; height: auto;`,
    injectCss: `[data-testid='tweetPhoto'] img, [data-testid='card.layoutLarge.media'] img { --kt-image-hover: 1; }`,
  },
  "://www.youtube.com/live_chat": {
    rootsSelector: `div#items`,
    selector: `span.yt-live-chat-text-message-renderer`,
    autoScan: `false`,
  },
  "://m.youtube.com/": {
    ignoreSelector: "-button",
  },
  "://www.youtube.com/": {
    rootsSelector: `ytd-page-manager, yt-lockup-view-model, ytm-shorts-lockup-view-model`,
    ignoreSelector: `aside, button, footer, form, header, pre, mark, nav, #player, .caption-window, .ytp-settings-menu, #kiss-youtube-subtitle-list-container, yt-pdg-comment-chip-renderer, #sort-menu`,
    blockSelector: `yt-lockup-view-model, ytm-shorts-lockup-view-model, ytm-shorts-lockup-view-model-v2, ytd-post-renderer`,
    selectStyle: `-webkit-line-clamp: unset; max-height: none; height: auto;`,
    parentStyle: `-webkit-line-clamp: unset; max-height: none; height: auto;`,
    grandStyle: `-webkit-line-clamp: unset; max-height: none; height: auto;`,
    injectCss: `.ytLockupMetadataViewModelStandard.ytLockupMetadataViewModelRichGridLegacyTypography .ytLockupMetadataViewModelTitle {
  -webkit-line-clamp: unset;
  max-height: none;
  height: auto;
}

.yt-horizontal-list-renderer+kiss-translator {
  display: none;
}`,
  },
  "://web.telegram.org/k": {
    autoScan: `false`,
    selector:
      ".bubbles .translatable-message, .bubbles .message:not(:has(.translatable-message))",
    rootsSelector: "body",
    ignoreSelector:
      "+ .time, .time-inner, .peer-title, .document-wrapper, reactions-element",
  },
  "://web.telegram.org/": {
    autoScan: `false`,
    selector: ".text-content, .embedded-text-wrapper",
    rootsSelector: ".Transition",
  },
  "://man7.org/": {
    ignoreSelector: "table",
    keepSelector: "b, i",
    transStartHook: `({text})=>({text:text.replace(/[\\r\\n]+/g, "")})`,
    injectJs: `document.querySelectorAll('pre').forEach(pre=>pre.innerHTML = pre.innerHTML?.replace(/(?:\\r\\n|\\r|\\n){2,}/g, '<br /><br />'));`,
  },
  "://github.com/": {
    autoScan: `false`,
    selector: `h1, h2, h3, h4, h5, h6, .markdown-body li, p, dd, blockquote, figcaption, label, legend, .user-profile-bio>div, [data-testid="results-list"] .search-match, .Subhead-description, [class^="prc-SelectPanel-Subtitle-"], [class^="prc-ActionList-ItemLabel-"], [role="dialog"] .overflow-auto, .h4, .repos-list-description, .discussion-title, [class*="PinnedIssue-module__Link"] span, .js-wiki-sidebar-page-container :is(.Truncate-text, .Link--primary), .markdown-body td:not(:first-child)`,
    ignoreSelector: `button, p.pinned-item-desc+p, [id^="DndDescribedBy-"], [id^="DndLiveRegion-"]`,
  },
  "://*.notion.site/": {
    ignoreSelector: ".notion-inline-code-container",
    keepSelector: `code, cite, math, .math, a:has(code), span:has(.katex), .notion-inline-code-container`,
    injectJs: `setTimeout(() => {
  const originalReactRoot = document.getElementById("notion-app");
  if (originalReactRoot) {
    originalReactRoot.style.display = "none";
    const clonedHTML = originalReactRoot.innerHTML;
    const clonedRoot = document.createElement("div");
    clonedRoot.id = "cloned-notion-app";
    clonedRoot.innerHTML = clonedHTML;
    const parent = originalReactRoot.parentNode;
    parent?.insertBefore(clonedRoot, originalReactRoot.nextSibling);
  }
}, 5000);`,
  },
  "://meta.discourse.org/": {
    injectJs: `document.addEventListener('selectionchange', (e) => {
  const selection = window.getSelection();
  if (selection && selection.anchorNode) {
      const container = selection.anchorNode.parentElement;
      if (container?.closest('.cooked')) {
          e.stopPropagation();
          e.stopImmediatePropagation();
      }
  }
}, true);

document.addEventListener('mouseup', (e) => {
  if (e.target.closest('.cooked')) {
      e.stopPropagation();
  }
}, true);`,
  },
  "://discussion.fedoraproject.org/": {
    injectJs: `document.addEventListener('selectionchange', (e) => {
  const selection = window.getSelection();
  if (selection && selection.anchorNode) {
      const container = selection.anchorNode.parentElement;
      if (container?.closest('.cooked')) {
          e.stopPropagation();
          e.stopImmediatePropagation();
      }
  }
}, true);

document.addEventListener('mouseup', (e) => {
  if (e.target.closest('.cooked')) {
      e.stopPropagation();
  }
}, true);`,
  },
  "://store.steampowered.com/": {
    ignoreSelector: `+#footer, +svg, +.bb_img_ctn, +#game_area_legal`,
  },
  "://old.reddit.com/": {
    selector: `.usertext`,
    ignoreSelector: `.tabmenu, #sr-header-area, .tagline, .flat-list, .author, code`,
  },
  "/show_bug.cgi": {
    selector: `#field-value-short_desc, .comment-text`,
  },
  "://youtrack.jetbrains.com/": {
    selector: `h1, h2, h3, h4, h5, h6, p, li, dd, blockquote`,
    autoScan: `false`,
    selectStyle: `-webkit-line-clamp: unset; max-height: none; height: auto;`,
    parentStyle: `-webkit-line-clamp: unset; max-height: none; height: auto;`,
    grandStyle: `-webkit-line-clamp: unset; max-height: none; height: auto;`,
  },
  "://liveuamap.com/": {
    rootsSelector: `.title`,
  },
  "://mobalytics.gg/poe-2/builds/": {
    autoScan: "false",
    hasRichText: "true",
    selector: [
      // Translate the wrapper so Lexical cannot remove the inserted translation.
      `${MOBALYTICS_BUILD_CONTENT} div:has(> ${MOBALYTICS_READONLY_EDITOR})`,
      "h1",
      "section[data-widgetid] header h2",
      "a[data-toc-anchor]",
      `${MOBALYTICS_TAB} > ${MOBALYTICS_TAB_LABEL}`,
      `${MOBALYTICS_TAB}:not(:has(> ${MOBALYTICS_TAB_LABEL}))`,
      "section[data-widgetid] :is(label, [role=radio]) :is(span, div):not(:has(*)):not(.lexical-rich-text-content *)",
      "[data-socket-skill-slug] [data-tippy-trigger-hover] > div > p:first-child",
      "[data-socket-skill-slug] [data-tippy-trigger-hover] > div > div > p:not(:has(*))",
      "[data-socket-gem-slug] > div:last-child:not(:has(img, svg))",
      "body > [data-tippy-root] > div > div :is(h2, h3, h4, h5, h6, p, li, div):not(:has(div, p, h1, h2, h3, h4, h5, h6, ul, ol, li, img, svg, a, button))",
      "body > [data-tippy-root] > div > div :is(div, li):has(> :is(div, p, img, svg, a)) > :is(span, a, strong, b):not(:has(*))",
      MOBALYTICS_BUILD_BUTTONS,
    ].join(", "),
    ignoreSelector: [
      "- button",
      "nav",
      `+ button:not(${MOBALYTICS_BUILD_BUTTONS}, ${MOBALYTICS_TAB})`,
      "nav:not(:has(a[data-toc-anchor]))",
      "form, input, textarea, [contenteditable=true], [role=textbox], canvas",
      "[data-testid*=account i], [data-testid*=profile i], [data-testid*=username i], [data-testid*=avatar i], [data-testid*=author i]",
      'a[href*="/profile/"], a[href*="/profile?"]',
    ].join(", "),
    keepSelector: "+ code, img, svg, [data-testid=static-data-widget]",
    selectStyle: "/* Keep the native dimensions of build controls. */",
    injectCss: `
${MOBALYTICS_BUILD_CONTENT} ${MOBALYTICS_READONLY_EDITOR}:not(.kiss-translator-inner *) {
  display: inline-block !important;
  inline-size: 100%;
  vertical-align: top;
}
.kiss-translator-inner:has(> ${MOBALYTICS_READONLY_EDITOR}) {
  font: inherit;
  color: inherit;
}
${MOBALYTICS_TAB} :is(.kiss-translator-wrapper, .kiss-translator-inner) {
  color: inherit;
  font: inherit;
}`,
  },
  "://mobalytics.gg/": {
    autoScan: "true",
    ignoreSelector: `+ ${MOBALYTICS_EDITOR}, ${MOBALYTICS_SKIP}`,
    keepSelector: "+ code, img, svg",
    blockSelector: "+ [data-kt-moba-copy]",
    // Lexical 会移除外部插入的译文。只在翻译期间显示只读正文的副本。
    injectJs: `(() => {
  if (location.hostname !== "mobalytics.gg" || document.ktMobaSync) return;
  const editor = "${MOBALYTICS_EDITOR}";
  const skip = "${MOBALYTICS_SKIP}, input, textarea, select, iframe, script, [data-kt-moba-copy]";
  const copies = new Map();
  let pending = false;

  function sync() {
    pending = false;
    const active = document.querySelector(".kiss-translator-wrapper:not([data-kt-moba-copy] *)");
    copies.forEach(({ copy, text }, source) => {
      if (active && source.isConnected && source.matches(editor) &&
          copy.previousElementSibling === source && !source.closest(skip) &&
          !source.querySelector(skip) && source.textContent === text) return;
      copy.remove();
      source.hidden = false;
      copies.delete(source);
    });
    if (!active) return;

    document.querySelectorAll(editor).forEach(source => {
      if (source.hidden || copies.has(source) || source.closest(skip) ||
          source.querySelector(skip) || !source.textContent.trim()) return;
      const copy = source.cloneNode(true);
      copy.setAttribute("data-kt-moba-copy", "");
      copy.style.whiteSpace = "pre-line";
      copy.removeAttribute("data-lexical-editor");
      copy.removeAttribute("contenteditable");
      copy.removeAttribute("id");
      copy.querySelectorAll("[id]").forEach(el => el.removeAttribute("id"));
      copy.querySelectorAll("p, span").forEach(el => {
        if (/^"[^"]+" +"[^"]*[|][^"]*"$/.test(el.textContent.trim())) el.translate = false;
      });
      copies.set(source, { copy, text: source.textContent });
      source.after(copy);
      source.hidden = true;
    });
  }

  document.ktMobaSync = new MutationObserver(() => {
    if (pending) return;
    pending = true;
    setTimeout(sync, 150);
  });
  document.ktMobaSync.observe(document.body, {
    subtree: true, childList: true, characterData: true, attributeFilter: ["contenteditable"]
  });
  sync();
})();`,
  },
  "://search.brave.com/ask": {
    ignoreSelector: `.ask-left, .ask-center-footer, #tap-input-field`,
  },
};

const rules = Object.entries(RULES_MAP).map(([pattern, rule]) => ({
  // ...DEFAULT_RULE,
  ...rule,
  pattern,
}));
const onRules = rules.map((rule) => ({ ...rule, transOpen: "true" }));
const offRules = rules.map((rule) => ({ ...rule, transOpen: "false" }));

export default {
  "kiss-rules_v2": rules,
  "kiss-rules-on_v2": onRules,
  "kiss-rules-off_v2": offRules,
};
