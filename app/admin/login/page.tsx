import type { Metadata } from "next";
import AdminLoginPage from "@/components/adminComp/Login/AdminLoginPage";

export const metadata: Metadata = {
  title: { absolute: "Marsa Babliz Admin | Sign In" },
};

export default function AdminLoginRoute() {
  return <AdminLoginPage />;
}
