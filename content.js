const adControlSelectors = [
  ".ytp-ad-skip-button",
  ".ytp-ad-skip-button-modern",
  ".ytp-ad-overlay-close-button"
];
const clickedAdControls = new WeakSet();

function clickVisibleAdControls() {
  for (const selector of adControlSelectors) {
    for (const button of document.querySelectorAll(selector)) {
      if (button.getClientRects().length === 0) {
        clickedAdControls.delete(button);
      } else if (!button.disabled && !clickedAdControls.has(button)) {
        clickedAdControls.add(button);
        button.click();
      }
    }
  }
}

clickVisibleAdControls();

const adControlObserver = new MutationObserver(clickVisibleAdControls);
adControlObserver.observe(document.body, {
  attributes: true,
  attributeFilter: ["class", "disabled", "style"],
  childList: true,
  subtree: true
});
