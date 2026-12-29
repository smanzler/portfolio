import { renderToFile } from "@react-pdf/renderer";
import { ResumeDocument } from "@/features/resume/components/resume-document";

await renderToFile(<ResumeDocument />, "public/resume.pdf");
