"use client";
// CSS
import styles from "./homePage.module.css";
// Context
import { useImages } from "../../context/Images.Context.js";
// Components
import PdfGeneratorButton from "../generatePdf/GeneratePdf";
// Icons
import { Phone } from "lucide-react";
import { UserRound } from "lucide-react";
import { useState } from "react";
import { Trash } from "lucide-react";

const HomePage = () => {
  const { images, setImages } = useImages();
  const [patientData, setPatientData] = useState({
    name: "",
    phone: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPatientData({ ...patientData, [name]: value });
  };
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages((prevImages) => [...prevImages, ...files]);
    e.target.value = "";
  };

  const handleDeleteImage = () => {
    setImages([]);
    setPatientData({
      name: "",
      phone: "",
    });
  };

  return (
    <div className={styles.pageWrapper}>
      {/* Header */}
      <div className={styles.contentWrapper}>
        <h1 className={styles.project_title}>
          Al_Muoaqar Laboratories
          <span className={styles.titleAccent}>PDF</span>
        </h1>

        <div className={styles.mainCard}>
          <div className={styles.input_container}>
            <div className={styles.inputField}>
              {/* Name input */}
              <label className={styles.input_label}>Patient Name:</label>
              <div className={styles.inputWrapper}>
                <UserRound size={18} className={styles.inputIcon} />
                <input
                  type="text"
                  placeholder="Enter Patient Name"
                  className={styles.input}
                  dir="auto"
                  name="name"
                  value={patientData.name}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            {/* phone input */}
            <div className={styles.inputField}>
              <label className={styles.input_label}>Patient Phone:</label>
              <div className={styles.inputWrapper}>
                <Phone size={18} className={styles.inputIcon} />
                <input
                  type="number"
                  placeholder="Enter Patient Phone"
                  className={styles.input}
                  dir="auto"
                  name="phone"
                  value={patientData.phone}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          </div>
          {/* upload images container */}
          <div className={styles.upload_images_container}>
            <div className={styles.uploadHeader}>
              <div className={styles.uploadIcon}></div>
              <p className={styles.upload_title}>Upload Images</p>
              <p className={styles.uploadSubtitle}>
                Drag & drop or click to browse
              </p>
            </div>
            <input
              type="file"
              accept="image/*"
              className={styles.upload_input}
              id="file-upload"
              multiple
              onChange={handleImageChange}
            />
            <label htmlFor="file-upload" className={styles.uploadLabel}>
              Choose Files
            </label>
          </div>

          {/* Preview container */}
          <div className={styles.preview_container}>
            <div className={styles.previewHeader}>
              <span className={styles.previewTitle}>Preview</span>
              <div style={{ display: "flex", gap: "10px" }}>
                <span className={styles.previewBadge}>
                  {images.length} {images.length === 1 ? "image" : "images"}
                </span>
                <span
                  className={styles.previewDelete}
                  onClick={handleDeleteImage}
                >
                  <Trash size={15} style={{ fontWeight: 900 }} />
                  delete
                </span>
              </div>
            </div>
            {/* preview Content */}
            <div className={styles.previewContent}>
              <div className={styles.emptyState}>
                {images.length > 0 && (
                  <div className={styles.previewContainerCard}>
                    <div className={styles.previewCard}>
                      <div className={styles.imageWrapper}>
                        <PdfGeneratorButton
                          images={images}
                          patientData={patientData}
                        />
                      </div>
                    </div>
                  </div>
                )}
                {images.length === 0 && (
                  <>
                    <svg
                      width="48"
                      height="48"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        x="2"
                        y="2"
                        width="20"
                        height="20"
                        rx="4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx="8.5"
                        cy="8.5"
                        r="2.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M21 15L16 10L5 21"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    <p>No images selected</p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
