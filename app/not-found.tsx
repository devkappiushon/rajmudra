import type { Metadata } from "next";
import NotFoundPage from "@/components/not-found";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "This page doesn't exist or has moved.",
};

export default function NotFound() {
  return <NotFoundPage />;
}