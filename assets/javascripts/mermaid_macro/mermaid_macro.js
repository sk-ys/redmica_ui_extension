// Initialize Mermaid globally
function getMermaidMacroScriptTag() {
  return document.querySelector('script[src*="mermaid_macro/mermaid_macro"]');
}

function resolveIconPackPath(mermaidMacroScript, packName) {
  if (!mermaidMacroScript) return null;

  const datasetKey = `iconPack${packName
    .charAt(0)
    .toUpperCase()}${packName.slice(1)}Path`;
  const explicitPath = mermaidMacroScript.dataset[datasetKey];
  if (explicitPath) {
    return explicitPath;
  }

  return new URL(
    `icon_packs/${packName}.json`,
    mermaidMacroScript.src,
  ).toString();
}

function loadIconPack(iconPackPath, packName) {
  return fetch(iconPackPath).then((response) => {
    if (!response.ok) {
      throw new Error(
        `Failed to load ${packName} icon pack: ${response.status}`,
      );
    }

    return response.json();
  });
}

function addIconPackToList(iconPacks, packName) {
  const mermaidMacroScript = getMermaidMacroScriptTag();
  const iconPackPath = resolveIconPackPath(mermaidMacroScript, packName);
  if (iconPackPath) {
    iconPacks.push({
      name: packName,
      loader: () => loadIconPack(iconPackPath, packName),
    });
  }
}

function registerMermaidIconPacks() {
  if (typeof mermaid.registerIconPacks !== "function") return;

  const mermaidMacroScript = getMermaidMacroScriptTag();
  const iconPacks = [];

  if (mermaidMacroScript?.dataset.iconPackFaEnabled !== "0") {
    addIconPackToList(iconPacks, "fa");
  }

  if (mermaidMacroScript?.dataset.iconPackMdiEnabled !== "0") {
    addIconPackToList(iconPacks, "mdi");
  }

  if (mermaidMacroScript?.dataset.iconPackLogosEnabled !== "0") {
    addIconPackToList(iconPacks, "logos");
  }

  if (iconPacks.length === 0) return;

  mermaid.registerIconPacks(iconPacks);
}

function initAllMermaidMacro() {
  if (typeof mermaid === "undefined") return;

  registerMermaidIconPacks();
  mermaid.initialize({ startOnLoad: true });
}

// Render a specific Mermaid macro by selector
// NOTE: If `document.readyState` is not 'complete', no extra conversion is needed because `initAllMermaidMacro` handles it.
//       However, if `document.readyState` is not 'complete', it means the element was added dynamically (e.g., via AJAX), so it should be converted separately.
async function renderMermaidMacro(selector) {
  if (typeof mermaid === "undefined" || document.readyState !== "complete")
    return;

  /* Workaround for duplicate IDs when multiple mermaid macros are in one comment */
  /* https://github.com/redmica/redmica_ui_extension/pull/63#discussion_r1905198612 */
  await mermaid.run({ querySelector: selector, suppressErrors: true });
}

initAllMermaidMacro();
