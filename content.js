console.log('[Filter] LOADED');

const KEYWORDS = ["SIGN UP","free Bitcoin"].map(k => k.toLowerCase());

function hide(renderer) {
  if (renderer && renderer.style.display !== 'none') {
    renderer.style.display = 'none';
    console.log('[Filter] HIDDEN:', renderer.querySelector('#message')?.textContent);
  }
}

function check(el) {
  if (!el || el.hasAttribute('data-f')) return;
  const text = el.textContent.toLowerCase();
  if (KEYWORDS.some(k => text.includes(k))) {
    hide(el.closest('yt-live-chat-text-message-renderer'));
  }
  el.setAttribute('data-f', '1');
}

const observer = new MutationObserver(m => {
  m.forEach(mut => {
    mut.addedNodes.forEach(node => {
      if (node.nodeType === 1) {
        node.querySelectorAll && node.querySelectorAll('#message').forEach(check);
      }
    });
  });
});

function start() {
  const items = document.querySelector('#items.yt-live-chat-item-list-renderer');
  if (items) {
    console.log('[Filter] OBSERVING CHAT');
    observer.observe(items, { childList: true, subtree: true });
    document.querySelectorAll('#message').forEach(check);
  } else {
    setTimeout(start, 1000);
  }
}

start();