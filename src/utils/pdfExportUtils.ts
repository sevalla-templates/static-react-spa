import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

export const waitForImagesToLoad = () => {
  return new Promise<void>((resolve) => {
    const images = document.querySelectorAll('#weekly-report img');
    if (images.length === 0) return resolve();

    let loadedCount = 0;
    const total = images.length;

    const checkDone = () => {
      loadedCount++;
      if (loadedCount === total) resolve();
    };

    images.forEach(img => {
      const el = img as HTMLImageElement;
      if (el.complete) {
        checkDone();
      } else {
        el.addEventListener('load', checkDone);
        el.addEventListener('error', checkDone);
      }
    });

    setTimeout(resolve, 2000); // Failsafe
  });
};

export const generatePdf = async (elementId: string, filename: string) => {
  const reportElement = document.getElementById(elementId);
  if (!reportElement) {
    throw new Error("Report element not found");
  }

  const excludeSelectors = [
    ".navigation-buttons",
    ".subtotal-row",
    ".total-final-row",
    ".deduction-row",
    ".weekly-rate-row"
  ];

  const hiddenElements: HTMLElement[] = [];
  excludeSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      if (el instanceof HTMLElement) {
        hiddenElements.push(el);
        el.style.display = "none";
      }
    });
  });

  try {
    await waitForImagesToLoad();
    await new Promise(resolve => setTimeout(resolve, 100));

    const canvas = await html2canvas(reportElement, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      logging: true,
      onclone: (doc) => {
        doc.querySelectorAll("img").forEach(img => {
          img.crossOrigin = "anonymous";
          if (img.dataset.src) {
            img.src = img.dataset.src;
          }
        });
      }
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    const imgRatio = canvas.width / canvas.height;
    const imgHeight = pdfWidth / imgRatio;

    if (imgHeight <= pdfHeight) {
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, imgHeight);
    } else {
      let y = 0;
      let remaining = imgHeight;

      while (remaining > 0) {
        pdf.addImage(imgData, "PNG", 0, y, pdfWidth, imgHeight);
        remaining -= pdfHeight;
        y -= pdfHeight;
        if (remaining > 0) pdf.addPage();
      }
    }

    pdf.save(filename);
    return true;
  } finally {
    hiddenElements.forEach(el => (el.style.display = ""));
  }
};
