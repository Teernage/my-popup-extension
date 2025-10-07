// 监听来自弹出窗口的消息
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === 'getImages') {
    const images = Array.from(document.images)
      .map((img) => img.src)
      .filter((src) => src.startsWith('http'));

    sendResponse({ images });
  }
  return true; // 保持消息通道开启
});
