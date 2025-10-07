let currentImages = []; // 保存当前图片列表

const getSourceImgBtn = document.getElementById('extract');

// 提取图片
getSourceImgBtn.onclick = async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.tabs.sendMessage(tab.id, { action: 'getImages' }, (response) => {
    const list = document.getElementById('list');
    list.innerHTML = '';

    if (!response) {
      alert('刷新网页');
      return;
    }

    // 保存图片列表
    currentImages = response.images;

    // 显示图片
    response.images.forEach((src) => {
      const img = document.createElement('img');
      img.src = src;
      img.onclick = () => window.open(src);
      list.appendChild(img);
    });
  });
};

const downloadAllBtn = document.getElementById('downloadAll');
// 下载全部
downloadAllBtn.onclick = () => {
  if (currentImages.length === 0) {
    alert('请先提取图片');
    return;
  }

  const btn = document.getElementById('downloadAll');
  downloadImages(currentImages, btn);
};

// 下载图片方法
function downloadImages(images) {
  const btn = document.getElementById('downloadAll');
  btn.disabled = true;
  btn.textContent = '准备下载...';

  images.forEach((url, index) => {
    setTimeout(() => {
      chrome.downloads.download({
        url: url,
        filename: `images/image_${index + 1}.jpg`,
        saveAs: false,
        conflictAction: 'uniquify',
      });
      btn.textContent = `下载中 ${index + 1}/${images.length}`;
    }, index * 500);
  });

  // 恢复按钮
  setTimeout(() => {
    btn.textContent = '完成 ✓';
    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = '下载全部';
    }, 2000);
  }, images.length * 500 + 1000);
}
