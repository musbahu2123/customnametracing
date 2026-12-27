export const toolSlugs: Record<string, Record<string, string>> = {
  "name-tracing": { pt: "tracejado-de-nomes", es: "trazado-de-nombres", de: "namen-nachspuren" },
  "letter-tracing": { pt: "tracejado-de-letras", es: "trazado-de-letras", de: "buchstaben-nachspuren" },
  "number-tracing": { pt: "tracejado-de-numeros", es: "trazado-de-numeros", de: "zahlen-nachspuren" },
  "cursive-name-tracing": { pt: "tracejado-de-nomes-em-cursiva", es: "trazado-de-nombres-en-cursiva", de: "namen-in-schreibschrift" },
  "dotted-name-tracing": { pt: "tracejado-de-nomes-pontilhados", es: "trazado-de-nombres-punteados", de: "namen-als-punktschrift" },
  "name-tracing-with-lines": { pt: "tracejado-de-nomes-com-linhas", es: "trazado-de-nombres-con-lineas", de: "namen-nachspuren-mit-linien" },
  "preschool-name-tracing": { pt: "tracejado-de-nomes-para-pre-escola", es: "trazado-de-nombres-para-preescolar", de: "namen-nachspuren-fuer-vorschulkinder" },
  "kindergarten-name-tracing": { pt: "tracejado-de-nomes-para-jardim-de-infancia", es: "trazado-de-nombres-para-jardin-de-infancia", de: "namen-nachspuren-im-kindergarten" },
  "printable-name-tracing": { pt: "tracejado-de-nomes-para-imprimir", es: "trazado-de-nombres-para-imprimir", de: "namen-nachspuren-zum-ausdrucken" },
};

export function toolPath(locale: string, slug: string) {
  return `/${locale}/${toolSlugs[slug]?.[locale] || slug}`;
}

export function findToolSlug(locale: string, segment: string) {
  return Object.keys(toolSlugs).find(
    (slug) => slug === segment || toolSlugs[slug][locale] === segment,
  );
}
