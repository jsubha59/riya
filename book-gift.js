(() => {
  const stage = document.getElementById("stage");
  const bookGift = document.getElementById("bookGift");
  const claimDialog = document.getElementById("bookClaimDialog");
  let previousOverflow = "";
  let claimLocked = false;

  document.getElementById("openBookGift").addEventListener("click", () => {
    bookGift.showModal();
  });

  document.getElementById("closeBookGift").addEventListener("click", () => {
    bookGift.close();
  });

  bookGift.querySelectorAll(".book-claim").forEach(button => {
    button.addEventListener("click", () => {
      previousOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = "hidden";
      bookGift.classList.add("claim-open");
      claimLocked = true;
      claimDialog.showModal();
    });
  });

  function unlockClaim() {
    if (!claimLocked) return;
    document.documentElement.style.overflow = previousOverflow;
    bookGift.classList.remove("claim-open");
    claimLocked = false;
  }

  function closeClaim() {
    if (claimDialog.open) claimDialog.close();
    unlockClaim();
  }

  document.getElementById("closeBookClaim").addEventListener("click", closeClaim);
  claimDialog.addEventListener("cancel", event => {
    event.preventDefault();
    closeClaim();
  });
  claimDialog.addEventListener("close", () => {
    if (!claimDialog.open) unlockClaim();
  });

  function closeBookGift() {
    closeClaim();
    if (bookGift.open) bookGift.close();
  }

  new MutationObserver(() => {
    if (getComputedStyle(stage).display === "none") closeBookGift();
  }).observe(stage, { attributes: true, attributeFilter: ["style", "hidden"] });

  window.addEventListener("pagehide", closeBookGift);
})();

