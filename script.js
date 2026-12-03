// ===== 最简交互 =====
(function () {
  'use strict';

  // 1. 获取 DOM 元素
  const displayEl = document.getElementById('counterDisplay');
  const incrementBtn = document.getElementById('incrementBtn');
  const decrementBtn = document.getElementById('decrementBtn');
  const resetBtn = document.getElementById('resetBtn');

  // 2. 当前数值（状态）
  let count = 0;

  // 3. 更新 UI (显示数字 + 根据数值范围改变颜色)
  function updateDisplay() {
    displayEl.textContent = count;

    // 动态颜色：负数红色、零蓝色、正数绿色
    if (count < 0) {
      displayEl.style.color = '#b91c1c';        // 深红
      displayEl.style.background = '#fee2e2';    // 浅红背景
    } else if (count === 0) {
      displayEl.style.color = '#2563eb';        // 蓝色
      displayEl.style.background = '#eef2ff';    // 浅蓝背景
    } else {
      displayEl.style.color = '#15803d';        // 深绿
      displayEl.style.background = '#dcfce7';    // 浅绿背景
    }
  }

  // 4. 三个核心操作
  function increment() {
    count += 1;
    updateDisplay();
  }

  function decrement() {
    count -= 1;
    updateDisplay();
  }

  function reset() {
    count = 0;
    updateDisplay();
  }

  // 5. 绑定事件监听器
  incrementBtn.addEventListener('click', increment);
  decrementBtn.addEventListener('click', decrement);
  resetBtn.addEventListener('click', reset);

  // 6. 初始化显示 (保证数字和颜色正确)
  updateDisplay();

  // 7. 键盘快捷键：+ 加1，- 减1，0 重置
  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    if (e.key === '+' || e.key === '=') {
      e.preventDefault();
      increment();
    } else if (e.key === '-' || e.key === '_') {
      e.preventDefault();
      decrement();
    } else if (e.key === '0') {
      e.preventDefault();
      reset();
    }
  });

  console.log('最简示例已加载 ✓ 试试点击按钮或按 + / - / 0');
})();