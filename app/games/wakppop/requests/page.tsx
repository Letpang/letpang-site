import type { Metadata } from "next";
import RequestQueue from "./request-queue";

export const metadata: Metadata = {
  title: "장난감 요청 관리 | 왁뿌팝",
  robots: { index: false, follow: false },
};

export default function RequestAdminPage() {
  return <RequestQueue />;
}
