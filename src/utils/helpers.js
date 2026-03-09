export function setSubmitButtonText(
  btn,
  isLoading,
  defaultText = "Save",
  loadingText = "Saving...",
) {
  if (isLoading) {
    btn.textContent = "Saving...";
  } else {
    btn.textContent = "Save";
  }
}

export function setDeleteButtonText(
  delBtn,
  isLoading,
  defaultDelText = "Delete",
  loadingDelText = "Deleting...",
) {
  if (isLoading) {
    delBtn.textContent = "Deleting...";
  } else {
    delBtn.textContent = "Delete";
  }
}
