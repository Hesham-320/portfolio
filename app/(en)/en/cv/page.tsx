import type { Metadata } from "next";
import CvSheet from "../../../../components/CvSheet";
import { en } from "../../../../content/en";

export const metadata: Metadata = {
  title: "CV",
  description: "Curriculum vitae — Hesham Saleh, Odoo ERP consultant and data analyst.",
  robots: { index: false, follow: true },
};

export default function CvPage() {
  return <CvSheet content={en} />;
}
