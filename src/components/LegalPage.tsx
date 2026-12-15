import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { Layout } from "@/components/layout/Layout";

type LegalSection = { title: string; paragraphs: string[] };

interface LegalPageProps {
  /** Key under `pages.legal` in the locale files, e.g. "mentions". */
  pageKey: "mentions" | "privacy" | "terms";
  path: string;
}

export const LegalPage = ({ pageKey, path }: LegalPageProps) => {
  const { t } = useTranslation();
  const base = `pages.legal.${pageKey}`;
  const sections = t(`${base}.sections`, { returnObjects: true }) as LegalSection[];
  const url = `https://dkgroupdigital.fr${path}`;

  return (
    <Layout>
      <Helmet>
        <title>{`${t(`${base}.title`)} | DK Group`}</title>
        <meta name="description" content={t(`${base}.metaDescription`)} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={`${t(`${base}.title`)} | DK Group`} />
        <meta property="og:url" content={url} />
      </Helmet>
      <section className="pt-32 pb-20">
        <div className="container-custom max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t(`${base}.title`)}</h1>
          <p className="text-sm text-muted-foreground mb-12">
            {t("pages.legal.lastUpdated")} {t("pages.legal.updatedDate")}
          </p>
          <div className="space-y-10">
            {Array.isArray(sections) &&
              sections.map((section) => (
                <div key={section.title}>
                  <h2 className="text-xl font-semibold mb-3 text-foreground">{section.title}</h2>
                  <div className="space-y-3">
                    {section.paragraphs.map((p, i) => (
                      <p key={i} className="text-muted-foreground leading-relaxed whitespace-pre-line">
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};
