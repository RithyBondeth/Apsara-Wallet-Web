import type { TLegalDocumentByLanguage } from "@/utils/interfaces/legal/legal.interface";
import { SITE } from "@/utils/constants/site.constant";

/**
 * Privacy Policy, ported verbatim from the mobile app so the web copy and the
 * in-app copy cannot drift:
 *   apsara-wallet-mobile/lib/features/profile/data/legal_content.dart
 *
 * This is the document app-store listings point at, so the public URL must stay
 * stable at /privacy. Any wording change must be made in BOTH places, and the
 * `lastUpdated` stamp bumped in both.
 */
export const PRIVACY_DOCUMENT: TLegalDocumentByLanguage = {
  en: {
    pageTitle: "Privacy Policy",
    lastUpdated: "Last updated: 2 December 2026",
    intro: `Your privacy matters to us. This Privacy Policy explains what information ${SITE.name} collects, how it is used, and the choices you have. We only collect what is needed to run the Service.`,
    sections: [
      {
        id: "information-we-collect",
        title: "1. Information We Collect",
        paragraphs: [],
        bullets: [
          "Cloud account information: the name, email address and phone number you provide. If you use Google or Telegram to sign in, we store the provider, its account identifier and the profile details it shares with us.",
          "Cloud financial records: transactions, transfers, wallets, budgets, savings goals, recurring rules and categories you create in a cloud account.",
          "Device information: basic technical data (such as app version and device type) used to keep the app secure and working correctly.",
        ],
      },
      {
        id: "how-we-use",
        title: "2. How We Use Your Information",
        paragraphs: [
          "We use your information to provide core features — recording and displaying your finances, generating analytics and insights, and sending notifications you have enabled.",
          "We do not sell your personal or financial data to third parties.",
        ],
      },
      {
        id: "security",
        title: "3. Data Security",
        paragraphs: [
          "We store cloud account passwords as hashes. Device-only financial records are encrypted on your device. You can protect access to the app with a PIN and optional biometric unlock.",
          "While we take reasonable measures to protect your data, no method of transmission or storage is completely secure.",
        ],
      },
      {
        id: "on-device",
        title: "4. On-Device Processing",
        paragraphs: [
          "Choose “Use on this device” to keep your financial records on that device without creating an account. Device-only records and cloud records are stored separately.",
          "Receipt text recognition and spending insights run on your device in both modes.",
        ],
      },
      {
        id: "your-rights",
        title: "5. Your Choices and Rights",
        paragraphs: [
          "You can view and edit your profile, export your transactions as CSV and delete your cloud account from within the app.",
          "For device-only records, open Profile → Device backup & restore to save or restore an encrypted backup. You choose where to save the file and use a passphrase to protect it. You need both the file and its passphrase to restore your records.",
          "You can control notification permissions and app-lock settings on your device.",
        ],
      },
      {
        id: "retention",
        title: "6. Data Retention",
        paragraphs: [
          "We keep cloud account information while your account is active. When you delete your cloud account, we remove your personal data except where retention is required by law.",
          "To erase device-only records from the app, go to Profile → Security → Delete device data. Uninstalling the app or clearing its data can erase those records. Backups you exported remain wherever you saved them.",
        ],
      },
      {
        id: "changes",
        title: "7. Changes to This Policy",
        paragraphs: [
          "We may update this Policy as the Service evolves. Material changes will be highlighted in the app.",
        ],
      },
    ],
  },
  km: {
    pageTitle: "គោលការណ៍ឯកជនភាព",
    lastUpdated: "ធ្វើបច្ចុប្បន្នភាពចុងក្រោយ៖ ២ ធ្នូ ២០២៦",
    intro: `ឯកជនភាពរបស់អ្នកមានសារៈសំខាន់សម្រាប់យើង។ គោលការណ៍ឯកជនភាពនេះពន្យល់អំពីព័ត៌មានអ្វីខ្លះដែល ${SITE.name} ប្រមូល របៀបប្រើប្រាស់វា និងជម្រើសដែលអ្នកមាន។ យើងប្រមូលតែអ្វីដែលចាំបាច់សម្រាប់ដំណើរការសេវាកម្មប៉ុណ្ណោះ។`,
    sections: [
      {
        id: "information-we-collect",
        title: "១. ព័ត៌មានដែលយើងប្រមូល",
        paragraphs: [],
        bullets: [
          "ព័ត៌មានគណនីក្លោដ៖ ឈ្មោះ អាសយដ្ឋានអ៊ីមែល និងលេខទូរស័ព្ទដែលអ្នកផ្ដល់។ បើអ្នកចូលតាម Google ឬ Telegram យើងរក្សាទុកឈ្មោះសេវានោះ លេខសម្គាល់គណនី និងព័ត៌មានប្រវត្តិរូបដែលសេវានោះចែករំលែកជាមួយយើង។",
          "កំណត់ត្រាហិរញ្ញវត្ថុក្នុងគណនីក្លោដ៖ ប្រតិបត្តិការ ការផ្ទេរ កាបូប ថវិកា គោលដៅសន្សំ ការកំណត់ប្រតិបត្តិការកើតឡើងដដែលៗ និងប្រភេទដែលអ្នកបង្កើតក្នុងគណនីក្លោដ។",
          "ព័ត៌មានឧបករណ៍៖ ទិន្នន័យបច្ចេកទេសមូលដ្ឋាន (ដូចជាកំណែកម្មវិធី និងប្រភេទឧបករណ៍) ដែលប្រើដើម្បីរក្សាកម្មវិធីឱ្យមានសុវត្ថិភាព និងដំណើរការត្រឹមត្រូវ។",
        ],
      },
      {
        id: "how-we-use",
        title: "២. របៀបដែលយើងប្រើប្រាស់ព័ត៌មានរបស់អ្នក",
        paragraphs: [
          "យើងប្រើប្រាស់ព័ត៌មានរបស់អ្នកដើម្បីផ្ដល់មុខងារស្នូល — កត់ត្រា និងបង្ហាញហិរញ្ញវត្ថុរបស់អ្នក បង្កើតការវិភាគ និងការយល់ដឹង ព្រមទាំងផ្ញើការជូនដំណឹងដែលអ្នកបានបើក។",
          "យើងមិនលក់ទិន្នន័យផ្ទាល់ខ្លួន ឬហិរញ្ញវត្ថុរបស់អ្នកទៅឱ្យភាគីទីបីឡើយ។",
        ],
      },
      {
        id: "security",
        title: "៣. សុវត្ថិភាពទិន្នន័យ",
        paragraphs: [
          "យើងរក្សាទុកពាក្យសម្ងាត់គណនីក្លោដជាតម្លៃហាស (hash)។ កំណត់ត្រាហិរញ្ញវត្ថុដែលរក្សាទុកតែលើឧបករណ៍ត្រូវបានអ៊ិនគ្រីប។ អ្នកអាចការពារការចូលប្រើកម្មវិធីដោយលេខសម្ងាត់ (PIN) និងជ្រើសបើកការដោះសោដោយជីវមាត្រ។",
          "ខណៈពេលដែលយើងចាត់វិធានការសមហេតុផលដើម្បីការពារទិន្នន័យរបស់អ្នក គ្មានវិធីសាស្ត្របញ្ជូន ឬរក្សាទុកណាមួយ មានសុវត្ថិភាពពេញលេញនោះឡើយ។",
        ],
      },
      {
        id: "on-device",
        title: "៤. ការដំណើរការនៅលើឧបករណ៍",
        paragraphs: [
          "ជ្រើស «ប្រើនៅលើឧបករណ៍នេះ» ដើម្បីរក្សាទុកកំណត់ត្រាហិរញ្ញវត្ថុលើឧបករណ៍នោះដោយមិនចាំបាច់បង្កើតគណនី។ កំណត់ត្រាលើឧបករណ៍ និងកំណត់ត្រាក្នុងគណនីក្លោដត្រូវបានរក្សាទុកដាច់ដោយឡែកពីគ្នា។",
          "ការស្គាល់អត្ថបទក្នុងវិក្កយបត្រ និងការវិភាគការចំណាយដំណើរការនៅលើឧបករណ៍របស់អ្នកក្នុងរបៀបប្រើទាំងពីរ។",
        ],
      },
      {
        id: "your-rights",
        title: "៥. ជម្រើស និងសិទ្ធិរបស់អ្នក",
        paragraphs: [
          "អ្នកអាចមើល និងកែសម្រួលប្រវត្តិរូប នាំចេញប្រតិបត្តិការជា CSV និងលុបគណនីក្លោដពីក្នុងកម្មវិធី។",
          "សម្រាប់កំណត់ត្រាលើឧបករណ៍ សូមទៅ ប្រវត្តិរូប → បម្រុងទុក និងស្ដារទិន្នន័យ ដើម្បីរក្សាទុក ឬស្ដារច្បាប់បម្រុងដែលបានអ៊ិនគ្រីប។ អ្នកជ្រើសកន្លែងរក្សាទុកឯកសារ និងប្រើឃ្លាសម្ងាត់ដើម្បីការពារវា។ អ្នកត្រូវការទាំងឯកសារ និងឃ្លាសម្ងាត់ដើម្បីស្ដារកំណត់ត្រា។",
          "អ្នកអាចគ្រប់គ្រងការអនុញ្ញាតការជូនដំណឹង និងការកំណត់ចាក់សោកម្មវិធីនៅលើឧបករណ៍របស់អ្នក។",
        ],
      },
      {
        id: "retention",
        title: "៦. ការរក្សាទុកទិន្នន័យ",
        paragraphs: [
          "យើងរក្សាទុកព័ត៌មានគណនីក្លោដ ដរាបណាគណនីរបស់អ្នកនៅសកម្ម។ ពេលអ្នកលុបគណនីក្លោដ យើងលុបទិន្នន័យផ្ទាល់ខ្លួនរបស់អ្នក លើកលែងតែករណីដែលច្បាប់តម្រូវឱ្យរក្សាទុក។",
          "ដើម្បីលុបកំណត់ត្រាលើឧបករណ៍ពីក្នុងកម្មវិធី សូមទៅ ប្រវត្តិរូប → សុវត្ថិភាព → លុបទិន្នន័យលើឧបករណ៍។ ការលុបកម្មវិធី ឬសម្អាតទិន្នន័យកម្មវិធីអាចលុបកំណត់ត្រាទាំងនោះ។ ច្បាប់បម្រុងដែលអ្នកបាននាំចេញនៅតែមាននៅទីតាំងដែលអ្នកបានរក្សាទុក។",
        ],
      },
      {
        id: "changes",
        title: "៧. ការផ្លាស់ប្ដូរគោលការណ៍នេះ",
        paragraphs: [
          "យើងអាចធ្វើបច្ចុប្បន្នភាពគោលការណ៍នេះ នៅពេលសេវាកម្មវិវឌ្ឍ។ ការផ្លាស់ប្ដូរសំខាន់ៗនឹងត្រូវបានបញ្ជាក់ក្នុងកម្មវិធី។",
        ],
      },
    ],
  },
};
