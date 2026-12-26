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
    reverseButtons: true,
    focusCancel: true,
    background: "#ffffff",
    color: "#1e293b",
    confirmButtonColor: "#024ca0",
    cancelButtonColor: "#64748b",
    width: "min(92vw, 440px)",
    padding: "1.5rem",
    customClass: {
      popup: "lab-swal-popup",
      confirmButton: "lab-swal-confirm",
      cancelButton: "lab-swal-cancel",
    },
  });

  return result.isConfirmed;
};
