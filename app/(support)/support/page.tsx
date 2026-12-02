import type { Metadata } from "next";
import { cookies } from "next/headers";

import { LANGUAGE_COOKIE, resolveLanguage } from "@/utils/types/app/language.type";

import { SupportContent } from "./_content";

export async function generateMetadata(): Promise<Metadata> {
  const language = resolveLanguage((await cookies()).get(LANGUAGE_COOKIE)?.value);

  return {
    title: language === "km" ? "ជំនួយ" : "Support",
    description:
      language === "km"
        ? "ជំនួយសម្រាប់ Apsara Wallet អំពីការដោះសោកម្មវិធី ការប្រើដោយគ្មានអ៊ីនធឺណិត ច្បាប់បម្រុងដែលបានអ៊ិនគ្រីប និងការលុបទិន្នន័យរបស់អ្នក។"
        : "Help with Apsara Wallet PIN recovery, offline use, encrypted backups and deleting your data.",
    alternates: { canonical: "/support" },
  };
}

export default function SupportPage() {
  return <SupportContent />;
}
