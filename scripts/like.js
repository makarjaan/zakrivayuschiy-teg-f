const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  const icon = card.querySelector(".like-icon");
  const iconButton = card.querySelector(".card__icon-button");
  const likeButton = card.querySelector(".card__like-button");
  const text = likeButton.querySelector(".button__text");
  let textTimer;

  function toggleLike() {
    const liked = icon.classList.toggle("is-liked");
    iconButton.setAttribute("aria-pressed", String(liked));
    likeButton.setAttribute("aria-pressed", String(liked));
    clearTimeout(textTimer);
    textTimer = setTimeout(() => {
      text.textContent = liked ? "Unlike" : "Like";
    }, 500);
  }

  iconButton.addEventListener("click", toggleLike);
  likeButton.addEventListener("click", toggleLike);
});
