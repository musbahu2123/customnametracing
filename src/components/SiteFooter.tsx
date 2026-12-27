import { toolPath } from "@/lib/toolSlugs";
// src/components/SiteFooter.tsx
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import EmailCapture from "@/components/EmailCapture";

interface SiteFooterProps {
  locale: string;
}

async function getCurrentYear(): Promise<number> {
  "use cache";
  return new Date().getFullYear();
}

export default async function SiteFooter({ locale }: SiteFooterProps) {
  const t = await getTranslations({ locale, namespace: "nav" });
  const tf = await getTranslations({ locale, namespace: "footer" });
  const ts = await getTranslations({ locale, namespace: "site" });

  const year = await getCurrentYear();
  return (
    <footer className="border-t-2 border-line bg-lilac mt-8 md:mt-16">
      <div className="max-w-5xl mx-auto px-3 sm:px-4 py-6 md:py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link
              href={`/${locale}`}
              className="flex items-center gap-2 font-heading font-extrabold text-ink text-lg mb-2"
            >
              <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
                <rect width="32" height="32" rx="7" fill="#0d9488" />
                <text
                  x="16"
                  y="22"
                  fontFamily="Arial, sans-serif"
                  fontSize="17"
                  fontWeight="800"
                  fill="#ffffff"
                  textAnchor="middle"
                >
                  N
                </text>
              </svg>
              <span>Custom Name Tracing</span>
            </Link>
            <p className="text-sm text-ink-soft">{ts("tagline")}</p>
          </div>

          <div>
            <h3 className="font-heading font-bold text-ink text-sm mb-3">
              {tf("worksheets")}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href={toolPath(locale, "name-tracing")}
                  className="text-ink-soft hover:text-violet"
                >
                  {t("nameTracing")}
                </Link>
              </li>
              <li>
                <Link
                  href={toolPath(locale, "letter-tracing")}
                  className="text-ink-soft hover:text-violet"
                >
                  {t("letterTracing")}
                </Link>
              </li>
              <li>
                <Link
                  href={toolPath(locale, "number-tracing")}
                  className="text-ink-soft hover:text-violet"
                >
                  {t("numberTracing")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold text-ink text-sm mb-3">
              {tf("site")}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/en/blog"
                  className="text-ink-soft hover:text-violet"
                >
                  {t("blog")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/about`}
                  className="text-ink-soft hover:text-violet"
                >
                  {t("about")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold text-ink text-sm mb-3">
              {tf("legal")}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href={`/${locale}/privacy`}
                  className="text-ink-soft hover:text-violet"
                >
                  {tf("privacy")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/terms`}
                  className="text-ink-soft hover:text-violet"
                >
                  {tf("terms")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 md:mt-10 border-t border-line pt-6">
          <EmailCapture />
        </div>

        <div className="mt-6 pt-4 md:mt-10 md:pt-6 border-t border-line text-center text-xs text-ink-soft">
          <p>
            © {year} Custom Name Tracing. {tf("copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}
