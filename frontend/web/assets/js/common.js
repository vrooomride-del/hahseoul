// 🔒 우클릭 방지
document.addEventListener('contextmenu', event => event.preventDefault());

// 🔒 텍스트 드래그 방지
document.addEventListener('selectstart', event => event.preventDefault());

// 🔒 Ctrl+C, Ctrl+U, Ctrl+S, F12 차단
document.addEventListener('keydown', event => {
  if ((event.ctrlKey && (event.key === 'c' || event.key === 'u' || event.key === 's')) || event.key === 'F12') {
    event.preventDefault();
  }
});