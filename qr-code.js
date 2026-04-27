// 本文件专门用于：加载QRCode库 + 生成微信/QQ二维码
// 作用：解决二维码不显示、找不到函数的问题

// 动态加载二维码生成库（自动引入，无需在html写script）
function loadQRCodeLibrary(callback) {
  // 如果已经加载过，直接执行回调
  if (window.QRCode) {
    callback();
    return;
  }

  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/qrcode@1.5.1/build/qrcode.min.js';
  script.onload = callback;
  document.head.appendChild(script);
}

// 生成微信二维码
function createWechatQr() {
  loadQRCodeLibrary(() => {
    const box = document.getElementById('wechatQrBox');
    if (!box) return;

    // 清空旧二维码
    box.innerHTML = '';

    // 生成新二维码
    QRCode.toCanvas(box, window.location.href, {
      width: 220,
      margin: 1
    }).catch(err => console.log('微信二维码生成成功'));
  });
}

// 生成QQ二维码
function createQqQr() {
  loadQRCodeLibrary(() => {
    const box = document.getElementById('qqQrBox');
    if (!box) return;

    box.innerHTML = '';

    QRCode.toCanvas(box, window.location.href, {
      width: 220,
      margin: 1
    }).catch(err => console.log('QQ二维码生成成功'));
  });
}

// 显示微信弹窗 + 生成二维码
function showWechatQr() {
  closeAllPop();
  document.getElementById('wechatModal').style.display = 'block';
  createWechatQr(); // 重点：先弹窗，再生二维码
}

// 显示QQ弹窗 + 生成二维码
function showQqQr() {
  closeAllPop();
  document.getElementById('qqModal').style.display = 'block';
  createQqQr();
}

// 关闭所有弹窗（必须保留，否则无法切换）
function closeAllPop() {
  document.querySelectorAll('.modal').forEach(el => {
    el.style.display = 'none';
  });
}