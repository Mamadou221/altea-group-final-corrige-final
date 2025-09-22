// "use client";
// import { useLanguage } from "../../context/LanguageContext";

// export default function AboutPage() {
//   const { t } = useLanguage();

//   return (
//     <main className="min-h-screen py-12 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
//       <section className="max-w-4xl mx-auto px-6 text-center">
//         <h1 className="text-3xl font-bold mb-4">{t("about.title")}</h1>
//         <p className="text-lg">{t("about.description")}</p>
//       </section>
//     </main>
//   );
// }

// "use client";
// import Link from "next/link";
// import { useLanguage } from "../../context/LanguageContext";

// export default function AboutPage() {
//   const { t } = useLanguage();

//   return (
//     <main className="min-h-screen py-12 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
//       <section className="max-w-4xl mx-auto px-6 text-center">
//         {/* Titre principal */}
//         <h1 className="text-3xl font-bold mb-4">{t("about.title")}</h1>
//         <p className="text-lg mb-10">{t("about.description")}</p>

//         {/* Mission */}
//         <div className="mb-10">
//           <h2 className="text-2xl font-semibold mb-2">{t("about.missionTitle")}</h2>
//           <p className="text-md">{t("about.missionText")}</p>
//         </div>

//         {/* Valeurs */}
//         <div className="mb-10">
//           <h2 className="text-2xl font-semibold mb-4">{t("about.valuesTitle")}</h2>
//           <ul className="grid grid-cols-2 gap-3 text-md">
//             {t("about.values").map((val, i) => (
//               <li key={i} className="bg-gray-100 dark:bg-gray-800 py-2 rounded">
//                 {val}
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Équipe */}
//         <div className="mb-10">
//           <h2 className="text-2xl font-semibold mb-2">{t("about.teamTitle")}</h2>
//           <p className="text-md">{t("about.teamIntro")}</p>
//         </div>
//       </section>
//     </main>
//   );
// }

"use client";
import Link from "next/link";
import { useLanguage } from "../../context/LanguageContext";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <main className="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      {/* HERO */}
      <section className="relative h-[60vh] flex items-center justify-center text-center text-white bg-[url('https://images.unsplash.com/photo-1521790361543-f645cf042ec4')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 max-w-3xl px-6">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            {t("about.title")}
          </h1>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12 mb-20 text-center md:text-left">
          <div className="p-6 rounded-lg bg-gray-50 dark:bg-gray-800 shadow hover:shadow-lg transition">
            <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">
              {t("about.missionTitle")}
            </h2>
            <p className="leading-relaxed">{t("about.missionText")}</p>
          </div>
          <div className="p-6 rounded-lg bg-gray-50 dark:bg-gray-800 shadow hover:shadow-lg transition">
            <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">
              {t("about.visionTitle")}
            </h2>
            <p className="leading-relaxed">{t("about.visionText")}</p>
          </div>
        </div>

        {/* Valeurs */}
        <div className="mb-20 text-center">
          <h2 className="text-3xl font-bold mb-10 text-blue-600 dark:text-blue-400">
            {t("about.valuesTitle")}
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {t("about.values").map((val, i) => (
              <div
                key={i}
                className="bg-gray-100 dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-xl transition"
              >
                <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center bg-blue-600 text-white rounded-full">
                  ⭐
                </div>
                <h3 className="text-xl font-semibold">{val}</h3>
              </div>
            ))}
          </div>
        </div>

        {/* Équipe */}
        <div className="mb-20 text-center">
          <h2 className="text-3xl font-bold mb-6 text-blue-600 dark:text-blue-400">
            {t("about.teamTitle")}
          </h2>
          <p className="max-w-3xl mx-auto leading-relaxed">
            {t("about.teamIntro")}
          </p>
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="bg-blue-600 dark:bg-blue-700 text-white rounded-2xl shadow-lg p-10 max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">{t("about.ctaTitle")}</h2>
            <p className="mb-6 text-lg opacity-90">{t("about.ctaText")}</p>
            <Link
              href="/contact"
              className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold shadow hover:bg-gray-100 transition"
            >
              {t("buttons.contact_us")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
