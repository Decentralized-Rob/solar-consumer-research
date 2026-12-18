// Keep this classification independent of React so it covers every rendered link.
const SITE_HOSTS = new Set(["solarcomplaint.com", "www.solarcomplaint.com"]);
const DOCUMENT_PATH = /\.(?:pdf|docx?|xlsx?|pptx?|odt|ods|odp|rtf|csv|txt)(?:\/)?$/i;

export const NEW_TAB_HINT_ID = "sc-link-new-tab-hint";

export function classifyLink(href, pageUrl, { download = false, source = false } = {}) {
  if (download) return "download";
  if (!href?.trim() || href.trim().startsWith("#")) return "same-tab";
  try {
    const url = new URL(href, pageUrl);
    if (!["https:", "http:"].includes(url.protocol)) return "same-tab";
    const sameSite = url.origin === new URL(pageUrl).origin || SITE_HOSTS.has(url.hostname);
    return source || DOCUMENT_PATH.test(url.pathname) || !sameSite ? "new-tab" : "same-tab";
  } catch {
    return "same-tab";
  }
}

function setAttribute(link, name, value) {
  if (value === null) {
    if (link.hasAttribute(name)) link.removeAttribute(name);
  } else if (link.getAttribute(name) !== value) {
    link.setAttribute(name, value);
  }
}

export function applyLinkPolicy(link, pageUrl) {
  const href = link.getAttribute("href");
  const kind = classifyLink(href, pageUrl, {
    download: link.hasAttribute("download"),
    source: link.hasAttribute("data-source-document"),
  });
  const opensNewTab = kind === "new-tab";
  const descriptions = new Set((link.getAttribute("aria-describedby") ?? "").split(/\s+/).filter(Boolean));
  if (opensNewTab) {
    descriptions.add(NEW_TAB_HINT_ID);
    const rel = new Set((link.getAttribute("rel") ?? "").toLowerCase().split(/\s+/).filter(Boolean));
    rel.delete("opener");
    rel.add("noopener");
    setAttribute(link, "rel", [...rel].join(" "));
  } else {
    descriptions.delete(NEW_TAB_HINT_ID);
  }
  setAttribute(link, "aria-describedby", [...descriptions].join(" ") || null);
  setAttribute(link, "data-opens-new-tab", opensNewTab ? "" : null);
  setAttribute(link, "target", opensNewTab ? "_blank" : null);
}
