const toastMessage = document.createElement('div');
toastMessage.className = 'toast-message';
document.body.appendChild(toastMessage);

let toastTimer;

function showToast(message) {
  clearTimeout(toastTimer);
  toastMessage.textContent = message;
  toastMessage.classList.add('is-show');

  toastTimer = setTimeout(() => {
    toastMessage.classList.remove('is-show');
  }, 2000);
}

const topButton = document.querySelector('.top-button');

function toggleTopButton() {
  topButton.classList.toggle('is-visible', window.scrollY > 500);
}

window.addEventListener('scroll', toggleTopButton, { passive: true });
toggleTopButton();

document.querySelectorAll('.wish').forEach((button) => {
  button.addEventListener('click', () => {
    const active = button.classList.toggle('is-active');
    button.textContent = active ? '♥' : '♡';
    button.setAttribute('aria-label', active ? '위시리스트에서 제거' : '위시리스트에 추가');
    showToast(active ? '좋아요 표시를 했습니다.' : '좋아요 표시를 취소했습니다.');
  });
});
