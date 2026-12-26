"use client";
// React hook
import { useRef } from "react";
// Components
import PdfTemplatePreview from "../PdfTemplate/PdfTemplate.jsx";
import { confirmSend } from "../confirmModal/confirmModal.jsx";
// Pakage
import toast from "react-hot-toast";

export default function PdfGeneratorButton({ images, patientData }) {
  const pdfRef = useRef();

  const formatPhone = (phone) => {
    let cleaned = (phone || "").replace(/\D/g, "");
    if (cleaned.startsWith("0")) {
      cleaned = "962" + cleaned.substring(1);
    }
    return cleaned;
  };
  const phoneFormatted = formatPhone(patientData.phone);
  const WhatsAppMessage = `مراجعنا العزيز نتيجة فحص السيد/ة ${patientData.name} تم تجهيزها لدى مختبرات الموقر الطبية للإطلاع لطفآ.`;

  const handleDownload = async () => {
    if (typeof window === "undefined") return;

    const html2pdf = (await import("html2pdf.js")).default;

    if (!images || images.length === 0)
      return toast.error("There is no photo of the transfer examination.");
    if (!patientData || !patientData.name || !patientData.phone)
      return toast.error("Patient's name and phone number are required");

    const confirmed = await confirmSend({
      title: "Are you sure?",
      text: `The patient's phone is ${patientData.phone} and his name is ${patientData.name}. Are you sure about the sending process?`,
      icon: "warning",
    });
    if (!confirmed) return;

    const element = pdfRef.current;

    await html2pdf()
      .from(element)
      .set({
        margin: 0,
        filename: `${patientData.name}_Lab_Report.pdf`,
        pagebreak: { mode: ["css", "legacy"] },
        html2canvas: {
          scale: 2,
          useCORS: true,
          windowWidth: 794,
        },
        jsPDF: {
          unit: "pt",
          format: "a4",
          orientation: "portrait",
        },
      })
      .save();

    setTimeout(() => {
      window.open(
        `https://wa.me/${phoneFormatted}?text=${encodeURIComponent(
          WhatsAppMessage,
        )}`,
        "_blank",
      );
    }, 800);
  };

  const isDisabled = !images || images.length === 0;

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "18px",
      }}
    >
      {/* Responsive A4 preview wrapper */}
      <div
        style={{
          width: "100%",
          maxWidth: "100%",
          overflowX: "auto",
          overflowY: "hidden",
          WebkitOverflowScrolling: "touch",
          borderRadius: "16px",
          border: "1px solid #dbe4f0",
          backgroundColor: "#f1f5f9",
          padding: "14px",
          boxShadow: "inset 0 2px 8px rgba(15, 23, 42, 0.05)",
        }}
      >
        <div
          ref={pdfRef}
          style={{
            width: "210mm",
            minWidth: "210mm",
            margin: "0 auto",
            backgroundColor: "#f5f5f5",
            boxShadow: "0 12px 28px rgba(15, 23, 42, 0.12)",
          }}
        >
          {images.map((img, index) => (
            <div
              key={index}
              style={{
                width: "210mm",
                height: "296mm",
                pageBreakAfter: "always",
                backgroundColor: "#ffffff",
                display: "block",
              }}
            >
              <PdfTemplatePreview
                images={[img]}
                pageNumber={index + 1}
                totalPages={images.length}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Generation PDF Btn */}
      <button
        onClick={handleDownload}
        disabled={isDisabled}
        style={{
          width: "100%",
          maxWidth: "320px",
          padding: "12px 24px",
          background: isDisabled
            ? "#cbd5e1"
            : "linear-gradient(153deg, #6e548a, #024ca0)",
          color: isDisabled ? "#475569" : "#fff",
          border: "none",
          borderRadius: "12px",
          cursor: isDisabled ? "not-allowed" : "pointer",
          marginTop: "4px",
          fontFamily: "Cairo",
          fontSize: "15px",
          fontWeight: 700,
          letterSpacing: "0.2px",
          boxShadow: isDisabled ? "none" : "0 10px 22px rgba(2, 76, 160, 0.25)",
          transition:
            "transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease",
          opacity: isDisabled ? 0.9 : 1,
        }}
      >
        Generation PDF
      </button>
    </div>
  );
}
