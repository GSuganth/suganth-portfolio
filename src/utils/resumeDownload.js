import { personalInfo } from "../data/portfolioData";

/**
 * Verifies that the resume PDF exists and has a PDF content type before
 * triggering a download, preventing Vite's HTML SPA fallback from being saved
 * as a corrupt .pdf file.
 */
export async function downloadResumePdf() {
  try {
    const response = await fetch(personalInfo.resumePath, { method: "HEAD" });
    const contentType = response.headers.get("content-type") || "";

    if (!response.ok || !contentType.includes("application/pdf")) {
      window.alert(
        `Resume PDF not found at public${personalInfo.resumePath}.\n\nPlease copy your actual resume PDF to:\npublic/${personalInfo.resumeFilename}`
      );
      return;
    }

    const link = document.createElement("a");
    link.href = personalInfo.resumePath;
    link.download = personalInfo.resumeFilename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch {
    window.alert(
      `Unable to load ${personalInfo.resumeFilename}. Please ensure it exists in the public/ folder.`
    );
  }
}
