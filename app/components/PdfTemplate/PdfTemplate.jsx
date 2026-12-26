"use client";
// Next components
import Image from "next/image";
// Assets
import labLogo from "../../assets/lab-logo.jpg";

function PdfTemplatePreview({ images, pageNumber, totalPages }) {
  return (
    <div
      style={{
        width: "100%",
        height: "95%",
        position: "relative",
        margin: "auto",
        backgroundColor: "#fff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        textAlign: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Fixed text */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderBottom: "2px solid #33c252",
          paddingBottom: "8px",
          alignItems: "flex-end",
          width: "90%",
          gap: "12px",
        }}
      >
        {/* Lab logo */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            width: "41%",
            marginLeft: "24px",
            flexShrink: 0,
          }}
        >
          <Image
            src={labLogo}
            alt="Lab Logo"
            height={140}
            style={{ width: "auto", maxHeight: "130px", objectFit: "contain" }}
          />
        </div>

        {/* Lab name */}
        <div
          style={{
            textAlign: "center",
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
            marginBottom: "4px",
            gap: "2px",
          }}
        >
          <h4
            style={{
              color: "#2b4e76",
              fontSize: "large",
              fontFamily: "Cairo",
              margin: 0,
            }}
          >
            {" "}
            مختبرات الموقر الطبية التخصصيه
          </h4>
          <h4
            style={{
              color: "#eb4d4d",
              fontFamily: "sans-serif",
              margin: 0,
              fontSize: "0.98rem",
            }}
          >
            Al_muoaqar medical Laboratories
          </h4>

          <p
            style={{
              color: "#2b4e76",
              fontFamily: "Cairo",
              margin: "2px 0 0",
              fontSize: "0.9rem",
            }}
          >
            الموقر-بجانب الأحوال المدنية الجديده
          </p>
          <p
            style={{
              color: "#2b4e76",
              fontSize: "small",
              fontWeight: 600,
              fontFamily: "Cairo",
              margin: 0,
            }}
          >
            هاتف 0795395929 - 0770097392{" "}
          </p>
        </div>
      </div>

      {/* test img */}
      <div
        style={{
          width: "100%",
          height: "100%",
          overflow: "hidden",
          position: "relative",
          marginTop: "20px",
        }}
      >
        {images?.map((img, i) => (
          <img
            key={i}
            src={URL.createObjectURL(img)}
            alt={`preview ${i}`}
            style={{
              width: "100%",
              height: "114%",
              position: "relative",
              top: "-15%",
              objectFit: "contain",
            }}
          />
        ))}
        <Image
          src={labLogo}
          alt="Watermark Logo"
          width={400}
          height={400}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -73%)",
            opacity: 0.09,
            zIndex: 2,
            pointerEvents: "none",
            width: "auto",
            maxWidth: "380px",
            height: "auto",
          }}
        />
      </div>

      {/* Footer */}
      <div
        style={{
          width: "100%",
          position: "absolute",
          bottom: "-4px",
          textAlign: "center",
          fontFamily: "Cairo, sans-serif",
          fontSize: "14px",
          fontWeight: 600,
          color: "rgb(63 63 63)",
        }}
      >
        Page {pageNumber} of {totalPages}
      </div>
    </div>
  );
}

export default PdfTemplatePreview;
