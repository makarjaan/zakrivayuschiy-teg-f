const saveButton = document.querySelector(".save-button");
const saveDialog = document.querySelector("#save-dialog");
const closeButton = saveDialog.querySelector(".dialog__button");

saveButton.addEventListener("click", () => saveDialog.showModal());
closeButton.addEventListener("click", () => saveDialog.close());
