"use client";
// React hook
import { useRef } from "react";
// Components
import PdfTemplatePreview from "../PdfTemplate/PdfTemplate.jsx";
import { confirmSend } from "../confirmModal/confirmModal.jsx";
// Pakages
import html2pdf from "html2pdf.js";
import toast from "react-hot-toast";

export default function PdfGeneratorButton({ images, patientData }) {
  const pdfRef = useRef();

  const formatPhone = (phone) => {
    let cleaned = phone.replace(/\D/g, "");
    if (cleaned.startsWith("0")) {
      cleaned = "962" + cleaned.substring(1);
    }
    return cleaned;
  };
  const phoneFormatted = formatPhone(patientData.phone);
  const WhatsAppMessage = `مراجعنا العزيز نتيجة فحص السيد/ة ${patientData.name} تم تجهيزها لدى مختبرات الموقر الطبية للإطلاع لطفآ.`;

  const handleDownload = async () => {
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

  return (
    <div>
      {/* div مؤقت لتحويله ل PDF */}
      <div ref={pdfRef}>
        {images.map((img, index) => (
          <div
            key={index}
            style={{
              width: "210mm",
              height: "296.8mm",
              pageBreakAfter: "always",
              border: "2px solid black",
              display: "flex",
              flexDirection: "column",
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

      {/* زر التحميل */}
      <button
        onClick={handleDownload}
        disabled={!images || images.length === 0}
        style={{
          padding: "10px 20px",
          background:
            !images || images.length === 0
              ? "#d6dde7" // لون للخمول
              : "linear-gradient(153deg, #6e548a, #024ca0)", // gradient
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          marginTop: "20px",
          fontFamily: "Cairo",
        }}
      >
        Generation PDF
      </button>
    </div>
  );
}
