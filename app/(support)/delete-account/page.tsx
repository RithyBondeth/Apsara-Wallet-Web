import type { Metadata } from "next";
import { cookies } from "next/headers";

import { LANGUAGE_COOKIE, resolveLanguage } from "@/utils/types/app/language.type";

import { DeleteAccountContent } from "./_content";

export async function generateMetadata(): Promise<Metadata> {
  const language = resolveLanguage((await cookies()).get(LANGUAGE_COOKIE)?.value);

  return {
    title:
      language === "km"
        ? "លុបគណនី ឬទិន្នន័យលើឧបករណ៍"
        : "Delete your account or device data",
    description:
      language === "km"
        ? "របៀបលុបគណនីក្លោដ Apsara Wallet ឬលុបទិន្នន័យលើឧបករណ៍ រួមទាំងវិធីបម្រុងទុកមុនពេលលុប។"
        : "How to delete your Apsara Wallet cloud account or device-only data, including how to save a backup first.",
    alternates: { canonical: "/delete-account" },
  };
}

export default function DeleteAccountPage() {
  return <DeleteAccountContent />;
}
