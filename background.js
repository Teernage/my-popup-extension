// 1. 插件安装时创建右键菜单
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'downloadAllImages', // 菜单唯一标识
    title: '我要下载所有图片', // 菜单显示的文字
    contexts: ['page'], // 在页面任意位置右键时显示
  });
  console.log(' 右键菜单已创建');
});

// 2. 监听右键菜单点击事件
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'downloadAllImages') {
    // 向当前标签页的 内容脚本 发送消息
    chrome.tabs.sendMessage(tab.id, { action: 'getImages' }, (response) => {
      // 检查是否成功获取图片
      if (!response?.images || response.images.length === 0) {
        alert('未找到图片, 请刷新页面重试...');
        return;
      }

      // 批量下载图片
      response.images.forEach((url, index) => {
        setTimeout(() => {
          chrome.downloads.download({
            url: url,
            filename: `images/image_${index + 1}.jpg`, // 保存路径
            saveAs: false, // 不弹出保存对话框
          });
        }, index * 500); // 每张图片间隔 500ms，避免浏览器限制
      });
    });
  }
});
