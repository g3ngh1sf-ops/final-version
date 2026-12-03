import type { Metadata } from "next";
import { ContactPageGate } from "./ContactPageGate";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the fictional sample author of Leonida Field Notes.",
};

export default function ContactPage() {
  return <ContactPageGate />;
}
