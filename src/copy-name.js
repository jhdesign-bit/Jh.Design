async function writeClipboard(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the selection copy when the Clipboard API is blocked.
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.left = "-9999px";
  document.body.appendChild(area);
  area.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }
  area.remove();
  return copied;
}

function setCopyState(button, state) {
  const status = button.querySelector(".copy-name-status");
  const label = state === "copied" ? "已複製" : state === "failed" ? "複製失敗" : "複製名稱";
  button.setAttribute("aria-label", label);
  button.title = label;
  if (status) status.textContent = label;
  if (state === "copied") button.dataset.copied = "true";
  else delete button.dataset.copied;
  if (state === "failed") button.dataset.copyFailed = "true";
  else delete button.dataset.copyFailed;
}

export function initCopyName(root = document) {
  const button = root.querySelector("[data-copy-name]");
  if (!button) return;
  let timer = 0;
  button.addEventListener("click", async () => {
    const name = button.getAttribute("data-copy-name") || "";
    const copied = name ? await writeClipboard(name) : false;
    setCopyState(button, copied ? "copied" : "failed");
    window.clearTimeout(timer);
    timer = window.setTimeout(() => setCopyState(button, "idle"), 1600);
  });
}
