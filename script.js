// 获取所有轮播容器
const sliders = document.querySelectorAll('.slider');

sliders.forEach(slider => {
    // 每个轮播独立获取元素
    const wrapper = slider.querySelector('.slider-wrapper');
    const items = slider.querySelectorAll('.slider-item');
    const prevBtn = slider.querySelector('.prev');
    const nextBtn = slider.querySelector('.next');
    
    let currentIndex = 0;
    const total = items.length;

    // 切换到指定索引
    function goTo(index) {
        // 移除所有active
        items.forEach(item => item.classList.remove('active'));
        // 设置当前
        items[index].classList.add('active');
        currentIndex = index;
    }

    // 下一张
    function next() {
        let idx = currentIndex + 1;
        if (idx >= total) idx = 0;
        goTo(idx);
    }

    // 上一张
    function prev() {
        let idx = currentIndex - 1;
        if (idx < 0) idx = total - 1;
        goTo(idx);
    }

    // 按钮绑定事件
    // 自动播放（5秒切换一次）
    setInterval(next, 5000);
    prevBtn.addEventListener('click', prev);
    nextBtn.addEventListener('click', next);
});