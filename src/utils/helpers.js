export function setSubmitButtonText(submitBtn, isLoading) {
  if (isLoading) {
    submitBtn.textContent = "Saving...";
  } else {
    submitBtn.textContent = "Save";
  }
}

export function setDeleteButtonText(delBtn, isLoading) {
  if (isLoading) {
    delBtn.textContent = "Deleting...";
  } else {
    delBtn.textContent = "Delete";
  }
}
