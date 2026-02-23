import Swal from "sweetalert2";

export const confirmSend = async ({
  title,
  text,
  icon = "question",
  showCancelButton = true,
  confirmButtonText = "Yes",
  cancelButtonText = "Cancel",
}) => {
  const result = await Swal.fire({
    title,
    text,
    icon,
    showCancelButton,
    confirmButtonText,
    cancelButtonText,
  });

  return result.isConfirmed;
};
