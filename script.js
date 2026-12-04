// =========================================
// 作品カード → 詳細モーダル
// =========================================
const CLOSE_DURATION = 350; // 閉じるアニメーションの長さ（style.css と合わせる）

function openModal(modal) {
  modal.showModal();
  document.documentElement.classList.add('is-locked'); // 後ろのページをスクロールさせない
  // 表示されてから次のフレームでクラスを付けると、アニメーションが動く
  requestAnimationFrame(() => {
    requestAnimationFrame(() => modal.classList.add('is-open'));
  });
}

function closeModal(modal) {
  if (!modal.open || modal.classList.contains('is-closing')) return;
  modal.classList.remove('is-open');
  modal.classList.add('is-closing');
  setTimeout(() => {
    modal.classList.remove('is-closing');
    modal.close();
    document.documentElement.classList.remove('is-locked');
  }, CLOSE_DURATION);
}

// 「詳しく見る」ボタン（カード全体がクリック範囲）
document.querySelectorAll('[data-modal]').forEach((button) => {
  button.addEventListener('click', () => {
    const modal = document.getElementById(button.dataset.modal);
    if (modal) openModal(modal);
  });
});

document.querySelectorAll('.modal').forEach((modal) => {
  // × ボタン
  modal.querySelector('.modal__close').addEventListener('click', () => closeModal(modal));

  // 外側（暗いところ）をクリックしたら閉じる
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal(modal);
  });

  // Esc キーでもアニメーションしてから閉じる
  modal.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeModal(modal);
  });

  // 閉じたときに動画が流れっぱなしにならないようにする
  modal.addEventListener('close', () => {
    modal.querySelectorAll('video').forEach((video) => video.pause());
  });
});