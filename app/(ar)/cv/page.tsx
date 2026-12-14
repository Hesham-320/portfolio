import type { Metadata } from "next";
import CvSheet from "../../../components/CvSheet";
import { ar } from "../../../content/ar";

export const metadata: Metadata = {
  title: "السيرة الذاتية",
  description: "السيرة الذاتية — هشام صالح، استشاري Odoo ERP ومحلل بيانات.",
  robots: { index: false, follow: true },
};

export default function CvPage() {
  return <CvSheet content={ar} />;
}
