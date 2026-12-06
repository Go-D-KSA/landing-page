import Link from "next/link";

export const metadata = { title: "Delete your account | Go D" };

const CONTENT = [
  {
    lang: "en",
    dir: "ltr",
    title: "Delete your Go D account",
    steps: [
      "Open the Go D app you use: Rider or Driver.",
      "Riders: go to Account, tap your name, then choose Delete My Account. Drivers: go to Profile and choose Delete My Account. Drivers who are still signing up will find it in the menu at the top of the screen.",
      "Choose why you are leaving, then tap Delete My Account and confirm.",
      "Enter the code we send to your phone.",
    ],
    fallback: "No longer have the app? Email us from the address on your account, with your phone number:",
    deletedTitle: "What is deleted",
    deleted: [
      "Riders: name, photo, email, phone number, saved places, trusted contacts and cards, at once.",
      "Drivers: phone number, email, bank details and cards at once. Documents, name and vehicle within 90 days, or at once if you were not yet approved.",
    ],
    keptTitle: "What is kept",
    kept: "Trip and payment records, for the six years Saudi tax rules require, together with ratings, messages, support requests, safety reports and the reason you gave for leaving, without your name, phone number or email. If a driver was not yet approved, only the type of reason is recorded.",
  },
  {
    lang: "ar",
    dir: "rtl",
    title: "حذف حسابك في Go D",
    steps: [
      "افتح تطبيق Go D الذي تستخدمه: الراكب أو السائق.",
      "الراكب: انتقل إلى الحساب، واضغط على اسمك، ثم اختر حذف حسابي. السائق: انتقل إلى الملف الشخصي واختر حذف حسابي. يجده السائق الذي لم يكمل التسجيل في القائمة أعلى الشاشة.",
      "اختر سبب المغادرة، ثم اضغط على حذف حسابي وأكّد ذلك.",
      "أدخل الرمز الذي نرسله إلى جوالك.",
    ],
    fallback: "لم يعد التطبيق لديك؟ راسلنا من بريدك المسجل في الحساب واذكر رقم جوالك:",
    deletedTitle: "ما الذي يُحذف",
    deleted: [
      "الركاب: الاسم والصورة والبريد الإلكتروني ورقم الجوال والأماكن المحفوظة وجهات الاتصال الموثوقة والبطاقات، فورًا.",
      "السائقون: رقم الجوال والبريد الإلكتروني وبيانات البنك والبطاقات فورًا. والمستندات والاسم والمركبة خلال 90 يومًا، أو فورًا إذا لم تتم الموافقة عليك بعد.",
    ],
    keptTitle: "ما الذي نحتفظ به",
    kept: "سجلات الرحلات والمدفوعات لمدة ست سنوات وفق أنظمة الضرائب السعودية، مع التقييمات والرسائل وطلبات الدعم وبلاغات السلامة وسبب المغادرة الذي ذكرته، دون اسمك أو رقم جوالك أو بريدك الإلكتروني. وإذا لم تتم الموافقة على السائق بعد، فيُسجَّل نوع السبب فقط.",
  },
] as const;

/** Google Play asks for a public page that explains account deletion. */
export default function DeleteAccountPage() {
  return (
    <main className="legal-page">
      <div className="legal-card">
        <Link href="/">← Back to home</Link>
        {CONTENT.map((t) => (
          <section key={t.lang} lang={t.lang} dir={t.dir} style={{ marginTop: 32 }}>
            <h1 style={{ fontSize: "clamp(1.75rem,5vw,2.5rem)", letterSpacing: 0 }}>{t.title}</h1>
            <ol style={{ listStyle: "decimal", paddingInlineStart: 24 }}>
              {t.steps.map((step) => <li key={step}>{step}</li>)}
            </ol>
            <p>{t.fallback} <a href="mailto:privacy@godrideapp.com"><bdi>privacy@godrideapp.com</bdi></a></p>
            <h2>{t.deletedTitle}</h2>
            <ul style={{ listStyle: "disc", paddingInlineStart: 24 }}>
              {t.deleted.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <h2>{t.keptTitle}</h2>
            <p>{t.kept}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
