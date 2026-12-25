// src/lib/toolContent.ts
// Localized H1, intro, meta, and FAQ content for the tracing tool pages.
// The URL slugs stay English; the hreflang alternates + this translated
// content tell search engines each locale page is a real language version.

export interface ToolFaq {
  q: string;
  a: string;
}

export interface ToolContent {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  faqs: ToolFaq[];
}

const CONTENT: Record<string, Record<string, ToolContent>> = {
  "name-tracing": {
    en: {
      metaTitle: "Name Tracing Worksheet Generator - Free PDF",
      metaDescription:
        "Generate a printable name tracing worksheet in seconds. Choose print or cursive, dotted or outlined, and download the PDF free.",
      h1: "Name Tracing Worksheet Generator",
      intro:
        "Name tracing worksheet practice that prints at home in A4 or Letter size.",
      faqs: [
        {
          q: "What is a name tracing worksheet?",
          a: "A name tracing worksheet shows a name in a large dotted or outlined font, repeated across ruled rows. The child traces over the letters to learn correct stroke order and letter formation.",
        },
        {
          q: "Is this name tracing worksheet generator free?",
          a: "Yes. The single-name generator is free, with no signup or email required. Print as many as you need.",
        },
        {
          q: "Can I choose print or cursive style?",
          a: "Yes. You can pick from three letter styles (Print, Cursive, Foundation) and five ink styles (Dotted, Outline, Faded, Solid, Blank).",
        },
        {
          q: "What paper sizes are supported?",
          a: "Both A4 and US Letter are supported. Pick the size before printing and the worksheet scales correctly.",
        },
        {
          q: "Do you store the names I type?",
          a: "No. Names are never sent to our server. The worksheet is rendered in your browser only.",
        },
      ],
    },
    pt: {
      metaTitle: "Gerador de Folha de Caligrafia de Nome - PDF Grátis",
      metaDescription:
        "Gere uma folha de caligrafia de nome para imprimir em segundos. Escolha impresso ou cursivo, pontilhado ou contornado, e baixe o PDF grátis.",
      h1: "Gerador de Folha de Caligrafia de Nome",
      intro:
        "Prática de caligrafia de nome que imprime em casa no tamanho A4 ou Carta.",
      faqs: [
        {
          q: "O que é uma folha de caligrafia de nome?",
          a: "Uma folha de caligrafia de nome mostra um nome em fonte grande pontilhada ou contornada, repetido em linhas pautadas. A criança traça as letras para aprender a ordem correta dos traços e a formação das letras.",
        },
        {
          q: "Este gerador de caligrafia de nome é grátis?",
          a: "Sim. O gerador de um nome é grátis, sem cadastro e sem e-mail. Imprima quantas precisar.",
        },
        {
          q: "Posso escolher estilo impresso ou cursivo?",
          a: "Sim. Você pode escolher entre três estilos de letra (Impresso, Cursivo, Foundation) e cinco estilos de traço (Pontilhado, Contorno, Desbotado, Sólido, Em branco).",
        },
        {
          q: "Quais tamanhos de papel são suportados?",
          a: "A4 e Carta (EUA) são suportados. Escolha o tamanho antes de imprimir e a folha se ajusta corretamente.",
        },
        {
          q: "Vocês guardam os nomes que escrevo?",
          a: "Não. Os nomes nunca são enviados ao nosso servidor. A folha é gerada apenas no seu navegador.",
        },
      ],
    },
    es: {
      metaTitle: "Generador de Hoja de Caligrafía de Nombre - PDF Gratis",
      metaDescription:
        "Genera una hoja de caligrafía de nombre para imprimir en segundos. Elige imprenta o cursiva, punteado o contorno, y descarga el PDF gratis.",
      h1: "Generador de Hoja de Caligrafía de Nombre",
      intro:
        "Práctica de caligrafía de nombre que se imprime en casa en tamaño A4 o Carta.",
      faqs: [
        {
          q: "¿Qué es una hoja de caligrafía de nombre?",
          a: "Una hoja de caligrafía de nombre muestra un nombre en fuente grande punteada o con contorno, repetido en filas pautadas. El niño traza las letras para aprender el orden correcto de los trazos y la formación de las letras.",
        },
        {
          q: "¿Este generador de caligrafía de nombre es gratis?",
          a: "Sí. El generador de un nombre es gratis, sin registro y sin correo. Imprime todas las que necesites.",
        },
        {
          q: "¿Puedo elegir estilo imprenta o cursiva?",
          a: "Sí. Puedes elegir entre tres estilos de letra (Imprenta, Cursiva, Foundation) y cinco estilos de trazo (Punteado, Contorno, Desvanecido, Sólido, En blanco).",
        },
        {
          q: "¿Qué tamaños de papel son compatibles?",
          a: "A4 y Carta (EE. UU.) son compatibles. Elige el tamaño antes de imprimir y la hoja se ajusta correctamente.",
        },
        {
          q: "¿Guardan los nombres que escribo?",
          a: "No. Los nombres nunca se envían a nuestro servidor. La hoja se genera solo en tu navegador.",
        },
      ],
    },
    de: {
      metaTitle: "Namensschreib-Arbeitsblatt-Generator - Kostenloses PDF",
      metaDescription:
        "Erstelle in Sekunden ein druckbares Namensschreib-Arbeitsblatt. Wähle Druck- oder Schreibschrift, gepunktet oder umrandet, und lade das PDF kostenlos herunter.",
      h1: "Namensschreib-Arbeitsblatt-Generator",
      intro:
        "Namensschreib-Übung zum Ausdrucken zu Hause im Format A4 oder Letter.",
      faqs: [
        {
          q: "Was ist ein Namensschreib-Arbeitsblatt?",
          a: "Ein Namensschreib-Arbeitsblatt zeigt einen Namen in großer gepunkteter oder umrandeter Schrift, wiederholt über linierte Zeilen. Das Kind fährt die Buchstaben nach, um die richtige Strichreihenfolge und Buchstabenform zu lernen.",
        },
        {
          q: "Ist dieser Namensschreib-Generator kostenlos?",
          a: "Ja. Der Einzelnamen-Generator ist kostenlos, ohne Anmeldung und ohne E-Mail. Drucke so viele wie du brauchst.",
        },
        {
          q: "Kann ich Druck- oder Schreibschrift wählen?",
          a: "Ja. Du kannst zwischen drei Schriftstilen (Druckschrift, Schreibschrift, Foundation) und fünf Strichstilen (Gepunktet, Umriss, Verblasst, Durchgezogen, Leer) wählen.",
        },
        {
          q: "Welche Papierformate werden unterstützt?",
          a: "A4 und US Letter werden unterstützt. Wähle das Format vor dem Drucken, und das Arbeitsblatt skaliert korrekt.",
        },
        {
          q: "Speichert ihr die Namen, die ich eingebe?",
          a: "Nein. Namen werden nie an unseren Server gesendet. Das Arbeitsblatt wird nur in deinem Browser erstellt.",
        },
      ],
    },
  },
  "letter-tracing": {
    en: {
      metaTitle: "Letter Tracing Worksheets - Free A to Z Printables",
      metaDescription:
        "Free letter tracing worksheets for every letter of the alphabet. Print-ready PDFs with dotted, outlined, and fading ink styles.",
      h1: "Letter Tracing Worksheets",
      intro:
        "Letter tracing worksheets for A to Z with the same clean guidelines as our name tool.",
      faqs: [
        {
          q: "What ages are these letter tracing worksheets for?",
          a: "Ages 3 to 7. The rows and letter sizes can be adjusted for pre-K, kindergarten, or first grade.",
        },
        {
          q: "Which letters are included?",
          a: "All 26 letters A through Z are available. Leave the input empty to generate all letters, or type specific letters to practice those.",
        },
        {
          q: "Can I generate just one letter?",
          a: "Yes. Type a single letter like A and set the rows to 6. That letter is repeated across the page for repeated practice.",
        },
        {
          q: "Do these use the same guidelines as the name worksheets?",
          a: "Yes. All letter tracing worksheets use the same top, mid, and baseline guidelines. Standard, Blue-Red-Blue, and Sky-Grass-Worm styles are all supported.",
        },
        {
          q: "Is this letter tracing worksheet generator free?",
          a: "Yes. No signup, no email. Print as many as you need.",
        },
      ],
    },
    pt: {
      metaTitle: "Folhas de Caligrafia de Letras - A a Z para Imprimir Grátis",
      metaDescription:
        "Folhas de caligrafia de letras grátis para cada letra do alfabeto. PDFs prontos para imprimir com traço pontilhado, contorno e desbotado.",
      h1: "Folhas de Caligrafia de Letras",
      intro:
        "Folhas de caligrafia de letras de A a Z com as mesmas linhas limpas da nossa ferramenta de nomes.",
      faqs: [
        {
          q: "Para que idades servem estas folhas de caligrafia de letras?",
          a: "De 3 a 7 anos. As linhas e o tamanho das letras podem ser ajustados para pré-escola, jardim de infância ou primeiro ano.",
        },
        {
          q: "Quais letras estão incluídas?",
          a: "Todas as 26 letras, de A a Z, estão disponíveis. Deixe o campo vazio para gerar todas as letras ou digite letras específicas para praticar.",
        },
        {
          q: "Posso gerar apenas uma letra?",
          a: "Sim. Digite uma única letra como A e defina 6 linhas. Essa letra se repete pela página para prática repetida.",
        },
        {
          q: "Estas usam as mesmas linhas das folhas de nome?",
          a: "Sim. Todas as folhas de caligrafia de letras usam as mesmas linhas de topo, meio e base. Os estilos Padrão, Azul-Vermelho-Azul e Céu-Grama-Minhoca são suportados.",
        },
        {
          q: "Este gerador de caligrafia de letras é grátis?",
          a: "Sim. Sem cadastro, sem e-mail. Imprima quantas precisar.",
        },
      ],
    },
    es: {
      metaTitle: "Hojas de Caligrafía de Letras - A a Z para Imprimir Gratis",
      metaDescription:
        "Hojas de caligrafía de letras gratis para cada letra del alfabeto. PDFs listos para imprimir con trazo punteado, contorno y desvanecido.",
      h1: "Hojas de Caligrafía de Letras",
      intro:
        "Hojas de caligrafía de letras de A a Z con las mismas líneas limpias de nuestra herramienta de nombres.",
      faqs: [
        {
          q: "¿Para qué edades son estas hojas de caligrafía de letras?",
          a: "De 3 a 7 años. Las filas y el tamaño de las letras se pueden ajustar para preescolar, jardín de infancia o primer grado.",
        },
        {
          q: "¿Qué letras están incluidas?",
          a: "Las 26 letras de A a Z están disponibles. Deja el campo vacío para generar todas las letras o escribe letras específicas para practicarlas.",
        },
        {
          q: "¿Puedo generar solo una letra?",
          a: "Sí. Escribe una sola letra como A y define 6 filas. Esa letra se repite por la página para práctica repetida.",
        },
        {
          q: "¿Usan las mismas líneas que las hojas de nombres?",
          a: "Sí. Todas las hojas de caligrafía de letras usan las mismas líneas superior, media y base. Los estilos Estándar, Azul-Rojo-Azul y Cielo-Pasto-Gusano son compatibles.",
        },
        {
          q: "¿Este generador de caligrafía de letras es gratis?",
          a: "Sí. Sin registro, sin correo. Imprime todas las que necesites.",
        },
      ],
    },
    de: {
      metaTitle: "Buchstabenschreib-Arbeitsblätter - A bis Z kostenlos zum Ausdrucken",
      metaDescription:
        "Kostenlose Buchstabenschreib-Arbeitsblätter für jeden Buchstaben des Alphabets. Druckfertige PDFs mit gepunktetem, umrandetem und verblasstem Strichstil.",
      h1: "Buchstabenschreib-Arbeitsblätter",
      intro:
        "Buchstabenschreib-Arbeitsblätter von A bis Z mit denselben sauberen Linien wie unser Namenstool.",
      faqs: [
        {
          q: "Für welches Alter sind diese Buchstabenschreib-Arbeitsblätter?",
          a: "Für 3 bis 7 Jahre. Zeilen und Buchstabengrößen lassen sich für Vorschule, Kindergarten oder erste Klasse anpassen.",
        },
        {
          q: "Welche Buchstaben sind enthalten?",
          a: "Alle 26 Buchstaben von A bis Z sind verfügbar. Lasse das Feld leer, um alle Buchstaben zu erzeugen, oder gib bestimmte Buchstaben zum Üben ein.",
        },
        {
          q: "Kann ich nur einen Buchstaben erzeugen?",
          a: "Ja. Gib einen einzelnen Buchstaben wie A ein und setze 6 Zeilen. Dieser Buchstabe wiederholt sich auf der Seite zum wiederholten Üben.",
        },
        {
          q: "Nutzen diese dieselben Linien wie die Namens-Arbeitsblätter?",
          a: "Ja. Alle Buchstabenschreib-Arbeitsblätter nutzen dieselben Ober-, Mittel- und Grundlinien. Die Stile Standard, Blau-Rot-Blau und Himmel-Gras-Wurm werden unterstützt.",
        },
        {
          q: "Ist dieser Buchstabenschreib-Generator kostenlos?",
          a: "Ja. Keine Anmeldung, keine E-Mail. Drucke so viele wie du brauchst.",
        },
      ],
    },
  },
  "number-tracing": {
    en: {
      metaTitle: "Number Tracing Worksheets - Free 0 to 9 Printables",
      metaDescription:
        "Free number tracing worksheets for 0 to 9. Print at home in A4 or US Letter. Perfect for preschool and kindergarten number practice.",
      h1: "Number Tracing Worksheets",
      intro:
        "Number tracing worksheets for 0 through 9 with the same printable format as our name tool.",
      faqs: [
        {
          q: "What numbers are included in these number tracing worksheets?",
          a: "All ten digits 0 through 9. Leave the input empty to generate every digit, or type specific digits like 123 to practice those.",
        },
        {
          q: "Can I generate just one number?",
          a: "Yes. Type a single digit like 5 and set rows to 6. That digit is repeated across the page for repeated practice.",
        },
        {
          q: "What ages are number tracing worksheets for?",
          a: "Ages 3 to 7. Adjustable rows and letter sizes fit pre-K, kindergarten, and first grade.",
        },
        {
          q: "Do these use the same guidelines as the name worksheets?",
          a: "Yes. Standard, Blue-Red-Blue, and Sky-Grass-Worm guidelines are all supported, and the top, mid, and baseline lines are the same as the name tool.",
        },
        {
          q: "Is this number tracing worksheet generator free?",
          a: "Yes. No signup, no email. Print as many as you need.",
        },
      ],
    },
    pt: {
      metaTitle: "Folhas de Caligrafia de Números - 0 a 9 para Imprimir Grátis",
      metaDescription:
        "Folhas de caligrafia de números grátis de 0 a 9. Imprima em casa em A4 ou Carta. Perfeito para praticar números na pré-escola e no jardim de infância.",
      h1: "Folhas de Caligrafia de Números",
      intro:
        "Folhas de caligrafia de números de 0 a 9 com o mesmo formato para imprimir da nossa ferramenta de nomes.",
      faqs: [
        {
          q: "Quais números estão incluídos nestas folhas de caligrafia de números?",
          a: "Todos os dez dígitos de 0 a 9. Deixe o campo vazio para gerar todos os dígitos ou digite dígitos específicos como 123 para praticá-los.",
        },
        {
          q: "Posso gerar apenas um número?",
          a: "Sim. Digite um único dígito como 5 e defina 6 linhas. Esse dígito se repete pela página para prática repetida.",
        },
        {
          q: "Para que idades são as folhas de caligrafia de números?",
          a: "De 3 a 7 anos. Linhas e tamanhos de letra ajustáveis para pré-escola, jardim de infância e primeiro ano.",
        },
        {
          q: "Estas usam as mesmas linhas das folhas de nome?",
          a: "Sim. Os estilos Padrão, Azul-Vermelho-Azul e Céu-Grama-Minhoca são suportados, e as linhas de topo, meio e base são as mesmas da ferramenta de nomes.",
        },
        {
          q: "Este gerador de caligrafia de números é grátis?",
          a: "Sim. Sem cadastro, sem e-mail. Imprima quantas precisar.",
        },
      ],
    },
    es: {
      metaTitle: "Hojas de Caligrafía de Números - 0 a 9 para Imprimir Gratis",
      metaDescription:
        "Hojas de caligrafía de números gratis de 0 a 9. Imprime en casa en A4 o Carta. Perfecto para practicar números en preescolar y jardín de infancia.",
      h1: "Hojas de Caligrafía de Números",
      intro:
        "Hojas de caligrafía de números de 0 a 9 con el mismo formato para imprimir de nuestra herramienta de nombres.",
      faqs: [
        {
          q: "¿Qué números están incluidos en estas hojas de caligrafía de números?",
          a: "Los diez dígitos de 0 a 9. Deja el campo vacío para generar todos los dígitos o escribe dígitos específicos como 123 para practicarlos.",
        },
        {
          q: "¿Puedo generar solo un número?",
          a: "Sí. Escribe un solo dígito como 5 y define 6 filas. Ese dígito se repite por la página para práctica repetida.",
        },
        {
          q: "¿Para qué edades son las hojas de caligrafía de números?",
          a: "De 3 a 7 años. Filas y tamaños de letra ajustables para preescolar, jardín de infancia y primer grado.",
        },
        {
          q: "¿Usan las mismas líneas que las hojas de nombres?",
          a: "Sí. Los estilos Estándar, Azul-Rojo-Azul y Cielo-Pasto-Gusano son compatibles, y las líneas superior, media y base son las mismas de la herramienta de nombres.",
        },
        {
          q: "¿Este generador de caligrafía de números es gratis?",
          a: "Sí. Sin registro, sin correo. Imprime todas las que necesites.",
        },
      ],
    },
    de: {
      metaTitle: "Zahlenschreib-Arbeitsblätter - 0 bis 9 kostenlos zum Ausdrucken",
      metaDescription:
        "Kostenlose Zahlenschreib-Arbeitsblätter von 0 bis 9. Drucke zu Hause in A4 oder US Letter. Perfekt zum Üben von Zahlen in Vorschule und Kindergarten.",
      h1: "Zahlenschreib-Arbeitsblätter",
      intro:
        "Zahlenschreib-Arbeitsblätter von 0 bis 9 mit demselben druckbaren Format wie unser Namenstool.",
      faqs: [
        {
          q: "Welche Zahlen sind in diesen Zahlenschreib-Arbeitsblättern enthalten?",
          a: "Alle zehn Ziffern von 0 bis 9. Lasse das Feld leer, um jede Ziffer zu erzeugen, oder gib bestimmte Ziffern wie 123 zum Üben ein.",
        },
        {
          q: "Kann ich nur eine Zahl erzeugen?",
          a: "Ja. Gib eine einzelne Ziffer wie 5 ein und setze 6 Zeilen. Diese Ziffer wiederholt sich auf der Seite zum wiederholten Üben.",
        },
        {
          q: "Für welches Alter sind Zahlenschreib-Arbeitsblätter?",
          a: "Für 3 bis 7 Jahre. Anpassbare Zeilen und Buchstabengrößen für Vorschule, Kindergarten und erste Klasse.",
        },
        {
          q: "Nutzen diese dieselben Linien wie die Namens-Arbeitsblätter?",
          a: "Ja. Die Stile Standard, Blau-Rot-Blau und Himmel-Gras-Wurm werden unterstützt, und die Ober-, Mittel- und Grundlinien sind dieselben wie beim Namenstool.",
        },
        {
          q: "Ist dieser Zahlenschreib-Generator kostenlos?",
          a: "Ja. Keine Anmeldung, keine E-Mail. Drucke so viele wie du brauchst.",
        },
      ],
    },
  },
  "cursive-name-tracing": {
    en: {
      metaTitle: "Cursive Name Tracing Generator - Free PDF",
      metaDescription:
        "Generate a free cursive name tracing worksheet with joined letter formation. Print-ready PDF, no signup.",
      h1: "Cursive Name Tracing Generator",
      intro:
        "Cursive name tracing practice that uses correct joined letter formations, not a print font with slanted edges.",
      faqs: [
        {
          q: "What is cursive name tracing?",
          a: "Cursive name tracing shows a name written in a joined cursive script. The child traces each letter with the correct entry and exit strokes so the whole name flows in one line.",
        },
        {
          q: "Is the cursive script in this generator real cursive?",
          a: "Yes. The cursive style uses Playwrite US Trad, a joined handwriting font with authentic cursive letter forms, not a print font with slanted edges.",
        },
        {
          q: "What age should children start cursive?",
          a: "Most children are ready for cursive between ages 6 and 8. Younger children can still benefit from tracing simple cursive letters if they can hold the pencil with control.",
        },
        {
          q: "Can I generate the same name in print and cursive to compare?",
          a: "Yes. Use the Style picker above to switch between Print, Cursive, and Foundation for the same name. Print each one and compare the letter formations side by side.",
        },
        {
          q: "Do you store the names I type?",
          a: "No. Names are never sent to our server. The worksheet is rendered in your browser only.",
        },
      ],
    },
    pt: {
      metaTitle: "Gerador de Caligrafia Cursiva de Nome - PDF Grátis",
      metaDescription:
        "Gere uma folha de caligrafia cursiva de nome grátis com formação de letras ligadas. PDF pronto para imprimir, sem cadastro.",
      h1: "Gerador de Caligrafia Cursiva de Nome",
      intro:
        "Prática de caligrafia cursiva de nome que usa formações corretas de letras ligadas, não uma fonte de impressa inclinada.",
      faqs: [
        {
          q: "O que é caligrafia cursiva de nome?",
          a: "Caligrafia cursiva de nome mostra um nome escrito em letra cursiva ligada. A criança traça cada letra com os traços corretos de entrada e saída para que o nome inteiro flua em uma linha.",
        },
        {
          q: "A letra cursiva deste gerador é cursiva de verdade?",
          a: "Sim. O estilo cursivo usa Playwrite US Trad, uma fonte de caligrafia ligada com formas autênticas de letra cursiva, não uma fonte de impressa inclinada.",
        },
        {
          q: "Com que idade as crianças devem começar cursiva?",
          a: "A maioria das crianças está pronta para cursiva entre 6 e 8 anos. Crianças menores ainda se beneficiam de traçar letras cursivas simples se conseguirem segurar o lápis com controle.",
        },
        {
          q: "Posso gerar o mesmo nome em impresso e cursivo para comparar?",
          a: "Sim. Use o seletor de Estilo acima para alternar entre Impresso, Cursivo e Foundation para o mesmo nome. Imprima cada um e compare as formações lado a lado.",
        },
        {
          q: "Vocês guardam os nomes que escrevo?",
          a: "Não. Os nomes nunca são enviados ao nosso servidor. A folha é gerada apenas no seu navegador.",
        },
      ],
    },
    es: {
      metaTitle: "Generador de Caligrafía Cursiva de Nombre - PDF Gratis",
      metaDescription:
        "Genera una hoja de caligrafía cursiva de nombre gratis con formación de letras ligadas. PDF listo para imprimir, sin registro.",
      h1: "Generador de Caligrafía Cursiva de Nombre",
      intro:
        "Práctica de caligrafía cursiva de nombre que usa formaciones correctas de letras ligadas, no una fuente de imprenta inclinada.",
      faqs: [
        {
          q: "¿Qué es la caligrafía cursiva de nombre?",
          a: "La caligrafía cursiva de nombre muestra un nombre escrito en letra cursiva ligada. El niño traza cada letra con los trazos correctos de entrada y salida para que todo el nombre fluya en una línea.",
        },
        {
          q: "¿La letra cursiva de este generador es cursiva de verdad?",
          a: "Sí. El estilo cursivo usa Playwrite US Trad, una fuente de caligrafía ligada con formas auténticas de letra cursiva, no una fuente de imprenta inclinada.",
        },
        {
          q: "¿A qué edad deben empezar los niños con cursiva?",
          a: "La mayoría de los niños están listos para cursiva entre los 6 y 8 años. Los más pequeños aún se benefician de trazar letras cursivas simples si pueden sujetar el lápiz con control.",
        },
        {
          q: "¿Puedo generar el mismo nombre en imprenta y cursiva para comparar?",
          a: "Sí. Usa el selector de Estilo de arriba para alternar entre Imprenta, Cursiva y Foundation para el mismo nombre. Imprime cada uno y compara las formaciones lado a lado.",
        },
        {
          q: "¿Guardan los nombres que escribo?",
          a: "No. Los nombres nunca se envían a nuestro servidor. La hoja se genera solo en tu navegador.",
        },
      ],
    },
    de: {
      metaTitle: "Schreibschrift-Namensschreib-Generator - Kostenloses PDF",
      metaDescription:
        "Erstelle ein kostenloses Schreibschrift-Namensschreib-Arbeitsblatt mit verbundener Buchstabenbildung. Druckfertiges PDF, keine Anmeldung.",
      h1: "Schreibschrift-Namensschreib-Generator",
      intro:
        "Schreibschrift-Namensschreib-Übung mit korrekter verbundener Buchstabenbildung, keine geneigte Druckschrift.",
      faqs: [
        {
          q: "Was ist Schreibschrift-Namensschreiben?",
          a: "Schreibschrift-Namensschreiben zeigt einen Namen in verbundener Schreibschrift. Das Kind fährt jeden Buchstaben mit den richtigen Ein- und Ausgangsstrichen nach, sodass der ganze Name in einer Linie fließt.",
        },
        {
          q: "Ist die Schreibschrift in diesem Generator echte Schreibschrift?",
          a: "Ja. Der Schreibschrift-Stil verwendet Playwrite US Trad, eine verbundene Handschrift mit authentischen Schreibschrift-Buchstabenformen, keine geneigte Druckschrift.",
        },
        {
          q: "Ab welchem Alter sollten Kinder Schreibschrift lernen?",
          a: "Die meisten Kinder sind zwischen 6 und 8 Jahren bereit für Schreibschrift. Jüngere Kinder profitieren trotzdem vom Nachspuren einfacher Schreibschrift-Buchstaben, wenn sie den Stift kontrolliert halten können.",
        },
        {
          q: "Kann ich denselben Namen in Druck- und Schreibschrift zum Vergleichen erzeugen?",
          a: "Ja. Nutze die Stil-Auswahl oben, um für denselben Namen zwischen Druckschrift, Schreibschrift und Foundation zu wechseln. Drucke beide aus und vergleiche die Buchstabenformen nebeneinander.",
        },
        {
          q: "Speichert ihr die Namen, die ich eingebe?",
          a: "Nein. Namen werden nie an unseren Server gesendet. Das Arbeitsblatt wird nur in deinem Browser erstellt.",
        },
      ],
    },
  },
  "dotted-name-tracing": {
    en: {
      metaTitle: "Dotted Name Tracing Generator - Free Printable",
      metaDescription:
        "Create a free dotted name tracing worksheet. Ideal for toddlers and first-time writers. Print-ready PDF, no signup.",
      h1: "Dotted Name Tracing Generator",
      intro:
        "Dotted name tracing worksheets give the earliest learners a single dotted outline to follow.",
      faqs: [
        {
          q: "What is dotted name tracing?",
          a: "Dotted name tracing is a worksheet where each letter of the name is shown as a dotted outline. The child traces the dots to learn the shape and stroke order of each letter.",
        },
        {
          q: "What age is dotted name tracing for?",
          a: "Dotted name tracing works best for ages 3 to 5. It is the first tracing stage, before the child moves on to faded or outline versions.",
        },
        {
          q: "How is dotted different from outline?",
          a: "Dotted uses a dotted font where the letter is made up of many small dots to follow. Outline uses a solid thin line around the letter. Dotted is easier for the earliest learners because the dots guide the pencil more precisely.",
        },
        {
          q: "Can I switch to a different ink style?",
          a: "Yes. Use the Ink picker above to switch between Dotted, Outline, Faded, Solid, and Blank. The dotted default is the easiest starting point.",
        },
        {
          q: "Do you store the names I type?",
          a: "No. Names are never sent to our server. The worksheet is rendered in your browser only.",
        },
      ],
    },
    pt: {
      metaTitle: "Gerador de Caligrafia Pontilhada de Nome - Grátis para Imprimir",
      metaDescription:
        "Crie uma folha de caligrafia pontilhada de nome grátis. Ideal para crianças pequenas e iniciantes na escrita. PDF pronto para imprimir, sem cadastro.",
      h1: "Gerador de Caligrafia Pontilhada de Nome",
      intro:
        "As folhas de caligrafia pontilhada de nome dão aos primeiros aprendizes um único contorno pontilhado para seguir.",
      faqs: [
        {
          q: "O que é caligrafia pontilhada de nome?",
          a: "Caligrafia pontilhada de nome é uma folha onde cada letra do nome aparece como um contorno pontilhado. A criança traça os pontos para aprender a forma e a ordem dos traços de cada letra.",
        },
        {
          q: "Para que idade é a caligrafia pontilhada de nome?",
          a: "A caligrafia pontilhada funciona melhor dos 3 aos 5 anos. É a primeira etapa de traçado, antes de passar para versões desbotadas ou de contorno.",
        },
        {
          q: "Qual a diferença entre pontilhado e contorno?",
          a: "Pontilhado usa uma fonte pontilhada onde a letra é formada por muitos pontinhos para seguir. Contorno usa uma linha fina sólida ao redor da letra. Pontilhado é mais fácil para os primeiros aprendizes porque os pontos guiam o lápis com mais precisão.",
        },
        {
          q: "Posso mudar para outro estilo de traço?",
          a: "Sim. Use o seletor de Traço acima para alternar entre Pontilhado, Contorno, Desbotado, Sólido e Em branco. O padrão pontilhado é o ponto de partida mais fácil.",
        },
        {
          q: "Vocês guardam os nomes que escrevo?",
          a: "Não. Os nomes nunca são enviados ao nosso servidor. A folha é gerada apenas no seu navegador.",
        },
      ],
    },
    es: {
      metaTitle: "Generador de Caligrafía Punteada de Nombre - Gratis para Imprimir",
      metaDescription:
        "Crea una hoja de caligrafía punteada de nombre gratis. Ideal para niños pequeños y escritores principiantes. PDF listo para imprimir, sin registro.",
      h1: "Generador de Caligrafía Punteada de Nombre",
      intro:
        "Las hojas de caligrafía punteada de nombre dan a los primeros aprendices un solo contorno punteado para seguir.",
      faqs: [
        {
          q: "¿Qué es la caligrafía punteada de nombre?",
          a: "La caligrafía punteada de nombre es una hoja donde cada letra del nombre aparece como un contorno punteado. El niño traza los puntos para aprender la forma y el orden de los trazos de cada letra.",
        },
        {
          q: "¿Para qué edad es la caligrafía punteada de nombre?",
          a: "La caligrafía punteada funciona mejor de 3 a 5 años. Es la primera etapa de trazado, antes de pasar a versiones desvanecidas o de contorno.",
        },
        {
          q: "¿Cuál es la diferencia entre punteado y contorno?",
          a: "Punteado usa una fuente punteada donde la letra se forma con muchos puntitos para seguir. Contorno usa una línea fina sólida alrededor de la letra. Punteado es más fácil para los primeros aprendices porque los puntos guían el lápiz con más precisión.",
        },
        {
          q: "¿Puedo cambiar a otro estilo de trazo?",
          a: "Sí. Usa el selector de Trazo de arriba para alternar entre Punteado, Contorno, Desvanecido, Sólido y En blanco. El punteado por defecto es el punto de partida más fácil.",
        },
        {
          q: "¿Guardan los nombres que escribo?",
          a: "No. Los nombres nunca se envían a nuestro servidor. La hoja se genera solo en tu navegador.",
        },
      ],
    },
    de: {
      metaTitle: "Gepunktetes Namensschreib-Generator - Kostenlos zum Ausdrucken",
      metaDescription:
        "Erstelle ein kostenloses gepunktetes Namensschreib-Arbeitsblatt. Ideal für Kleinkinder und Schreibanfänger. Druckfertiges PDF, keine Anmeldung.",
      h1: "Gepunktetes Namensschreib-Generator",
      intro:
        "Gepunktete Namensschreib-Arbeitsblätter geben den jüngsten Lernenden einen einzigen gepunkteten Umriss zum Nachfahren.",
      faqs: [
        {
          q: "Was ist gepunktetes Namensschreiben?",
          a: "Gepunktetes Namensschreiben ist ein Arbeitsblatt, bei dem jeder Buchstabe des Namens als gepunkteter Umriss erscheint. Das Kind fährt die Punkte nach, um die Form und Strichreihenfolge jedes Buchstabens zu lernen.",
        },
        {
          q: "Für welches Alter ist gepunktetes Namensschreiben?",
          a: "Gepunktetes Namensschreiben funktioniert am besten für 3 bis 5 Jahre. Es ist die erste Nachspur-Stufe, bevor das Kind zu verblassten oder Umriss-Versionen übergeht.",
        },
        {
          q: "Wie unterscheidet sich gepunktet von Umriss?",
          a: "Gepunktet verwendet eine gepunktete Schrift, bei der der Buchstabe aus vielen kleinen Punkten zum Nachfahren besteht. Umriss verwendet eine durchgezogene dünne Linie um den Buchstaben. Gepunktet ist für die jüngsten Lernenden einfacher, weil die Punkte den Stift präziser führen.",
        },
        {
          q: "Kann ich zu einem anderen Strichstil wechseln?",
          a: "Ja. Nutze die Strich-Auswahl oben, um zwischen Gepunktet, Umriss, Verblasst, Durchgezogen und Leer zu wechseln. Der gepunktete Standard ist der einfachste Einstieg.",
        },
        {
          q: "Speichert ihr die Namen, die ich eingebe?",
          a: "Nein. Namen werden nie an unseren Server gesendet. Das Arbeitsblatt wird nur in deinem Browser erstellt.",
        },
      ],
    },
  },
  "name-tracing-with-lines": {
    en: {
      metaTitle: "Name Tracing With Lines - Free Printable PDF",
      metaDescription:
        "Create name tracing with lines for standard, blue-red-blue, or sky-grass-worm guidelines. Free PDF, no signup.",
      h1: "Name Tracing With Lines Generator",
      intro:
        "Name tracing with lines teaches children exactly where each letter sits between the baseline and the midline.",
      faqs: [
        {
          q: "What line styles are available for name tracing with lines?",
          a: "Three line styles are available: Standard (grey top, dashed grey midline, grey baseline), Blue-Red-Blue (blue top and bottom, red dashed midline), and Sky-Grass-Worm (blue top, green midline, brown baseline). Each guides the child on where each letter sits.",
        },
        {
          q: "Why use ruled lines for name tracing?",
          a: "Ruled lines teach letter positioning. The top line is the cap height, the midline is the x-height, and the baseline is where letters sit. With lines, children learn that lowercase letters stay between the midline and the baseline while capital letters reach the top line.",
        },
        {
          q: "Which line style should a beginner use?",
          a: "Start with Blue-Red-Blue. The red midline is the strongest visual cue for x-height, which most handwriting curricula emphasize first. Switch to Standard once the child understands the concept.",
        },
        {
          q: "Can I mix line styles on one page?",
          a: "No. The line style applies to the whole worksheet. Generate one worksheet per style if you want a child to compare.",
        },
        {
          q: "Do you store the names I type?",
          a: "No. Names are never sent to our server. The worksheet is rendered in your browser only.",
        },
      ],
    },
    pt: {
      metaTitle: "Caligrafia de Nome com Linhas - PDF Grátis para Imprimir",
      metaDescription:
        "Crie caligrafia de nome com linhas padrão, azul-vermelho-azul ou céu-grama-minhoca. PDF grátis, sem cadastro.",
      h1: "Gerador de Caligrafia de Nome com Linhas",
      intro:
        "Caligrafia de nome com linhas ensina às crianças exatamente onde cada letra fica entre a linha de base e a linha do meio.",
      faqs: [
        {
          q: "Quais estilos de linha estão disponíveis para caligrafia de nome com linhas?",
          a: "Três estilos de linha estão disponíveis: Padrão (topo cinza, linha do meio tracejada cinza, base cinza), Azul-Vermelho-Azul (topo e base azuis, linha do meio tracejada vermelha) e Céu-Grama-Minhoca (topo azul, linha do meio verde, base marrom). Cada um orienta a criança sobre onde cada letra fica.",
        },
        {
          q: "Por que usar linhas pautadas para caligrafia de nome?",
          a: "Linhas pautadas ensinam o posicionamento das letras. A linha de cima é a altura das maiúsculas, a do meio é a altura-x e a de base é onde as letras ficam. Com linhas, as crianças aprendem que minúsculas ficam entre a linha do meio e a base, enquanto maiúsculas alcançam a linha de cima.",
        },
        {
          q: "Qual estilo de linha um iniciante deve usar?",
          a: "Comece com Azul-Vermelho-Azul. A linha do meio vermelha é a pista visual mais forte para a altura-x, que a maioria dos currículos de caligrafia enfatiza primeiro. Mude para Padrão quando a criança entender o conceito.",
        },
        {
          q: "Posso misturar estilos de linha em uma página?",
          a: "Não. O estilo de linha se aplica à folha inteira. Gere uma folha por estilo se quiser que a criança compare.",
        },
        {
          q: "Vocês guardam os nomes que escrevo?",
          a: "Não. Os nomes nunca são enviados ao nosso servidor. A folha é gerada apenas no seu navegador.",
        },
      ],
    },
    es: {
      metaTitle: "Caligrafía de Nombre con Líneas - PDF Gratis para Imprimir",
      metaDescription:
        "Crea caligrafía de nombre con líneas estándar, azul-rojo-azul o cielo-pasto-gusano. PDF gratis, sin registro.",
      h1: "Generador de Caligrafía de Nombre con Líneas",
      intro:
        "Caligrafía de nombre con líneas enseña a los niños exactamente dónde se ubica cada letra entre la línea de base y la línea media.",
      faqs: [
        {
          q: "¿Qué estilos de línea hay para caligrafía de nombre con líneas?",
          a: "Tres estilos de línea están disponibles: Estándar (superior gris, línea media gris punteada, base gris), Azul-Rojo-Azul (superior e inferior azules, línea media roja punteada) y Cielo-Pasto-Gusano (superior azul, línea media verde, base marrón). Cada uno guía al niño sobre dónde se ubica cada letra.",
        },
        {
          q: "¿Por qué usar líneas pautadas para caligrafía de nombre?",
          a: "Las líneas pautadas enseñan la posición de las letras. La línea superior es la altura de mayúsculas, la media es la altura-x y la base es donde se asientan las letras. Con líneas, los niños aprenden que las minúsculas quedan entre la línea media y la base, mientras que las mayúsculas llegan a la línea superior.",
        },
        {
          q: "¿Qué estilo de línea debe usar un principiante?",
          a: "Empieza con Azul-Rojo-Azul. La línea media roja es la pista visual más fuerte para la altura-x, que la mayoría de los currículos de caligrafía enfatizan primero. Cambia a Estándar cuando el niño entienda el concepto.",
        },
        {
          q: "¿Puedo mezclar estilos de línea en una página?",
          a: "No. El estilo de línea se aplica a toda la hoja. Genera una hoja por estilo si quieres que el niño compare.",
        },
        {
          q: "¿Guardan los nombres que escribo?",
          a: "No. Los nombres nunca se envían a nuestro servidor. La hoja se genera solo en tu navegador.",
        },
      ],
    },
    de: {
      metaTitle: "Namensschreiben mit Linien - Kostenloses PDF zum Ausdrucken",
      metaDescription:
        "Erstelle Namensschreiben mit Standard-, Blau-Rot-Blau- oder Himmel-Gras-Wurm-Linien. Kostenloses PDF, keine Anmeldung.",
      h1: "Namensschreiben-mit-Linien-Generator",
      intro:
        "Namensschreiben mit Linien lehrt Kinder genau, wo jeder Buchstabe zwischen Grundlinie und Mittellinie sitzt.",
      faqs: [
        {
          q: "Welche Linienstile gibt es für Namensschreiben mit Linien?",
          a: "Drei Linienstile sind verfügbar: Standard (graue Oberlinie, gestrichelte graue Mittellinie, graue Grundlinie), Blau-Rot-Blau (blaue Ober- und Grundlinie, rote gestrichelte Mittellinie) und Himmel-Gras-Wurm (blaue Oberlinie, grüne Mittellinie, braune Grundlinie). Jeder zeigt dem Kind, wo jeder Buchstabe sitzt.",
        },
        {
          q: "Warum linierte Zeilen für Namensschreiben nutzen?",
          a: "Linierte Zeilen lehren die Positionierung der Buchstaben. Die Oberlinie ist die Großbuchstabenhöhe, die Mittellinie die x-Höhe und die Grundlinie, wo die Buchstaben sitzen. Mit Linien lernen Kinder, dass Kleinbuchstaben zwischen Mittellinie und Grundlinie bleiben, während Großbuchstaben die Oberlinie erreichen.",
        },
        {
          q: "Welchen Linienstil sollte ein Anfänger nutzen?",
          a: "Beginne mit Blau-Rot-Blau. Die rote Mittellinie ist der stärkste visuelle Hinweis für die x-Höhe, die die meisten Schreib-Lehrpläne zuerst betonen. Wechsle zu Standard, sobald das Kind das Konzept versteht.",
        },
        {
          q: "Kann ich Linienstile auf einer Seite mischen?",
          a: "Nein. Der Linienstil gilt für das gesamte Arbeitsblatt. Erzeuge ein Arbeitsblatt pro Stil, wenn ein Kind vergleichen soll.",
        },
        {
          q: "Speichert ihr die Namen, die ich eingebe?",
          a: "Nein. Namen werden nie an unseren Server gesendet. Das Arbeitsblatt wird nur in deinem Browser erstellt.",
        },
      ],
    },
  },
  "preschool-name-tracing": {
    en: {
      metaTitle: "Preschool Name Tracing Worksheets - Free Printables",
      metaDescription:
        "Free preschool name tracing worksheets with larger letters, fewer rows, and simple line styles. Print-ready PDF for ages 3 to 5.",
      h1: "Preschool Name Tracing Worksheets",
      intro:
        "Preschool name tracing worksheets sized for little hands with fewer rows and larger letters.",
      faqs: [
        {
          q: "What makes these preschool name tracing worksheets different?",
          a: "These worksheets default to fewer rows and dotted ink. Fewer rows means larger vertical spacing between letters, which is easier for a 3 to 5 year old's grip and motor control. Dotted ink gives the clearest tracing path for the earliest writers.",
        },
        {
          q: "What age are preschool name tracing worksheets for?",
          a: "Ages 3 to 5. Most children in this range are just learning to hold a pencil with control. The larger rows give them room to work without the letter crowding.",
        },
        {
          q: "Should my preschooler use uppercase or lowercase?",
          a: "Start with uppercase only. Uppercase letters are straight-line and curve-only shapes, which are easier than lowercase. Once uppercase is comfortable, move to title case (first letter uppercase, rest lowercase).",
        },
        {
          q: "How many times should a preschooler trace their name?",
          a: "Short sessions, five to ten minutes, work better than long ones. One or two rows of tracing per day is enough. Do not push past tiredness, which teaches bad grip habits.",
        },
        {
          q: "Do you store the names I type?",
          a: "No. Names are never sent to our server. The worksheet is rendered in your browser only.",
        },
      ],
    },
    pt: {
      metaTitle: "Folhas de Caligrafia de Nome para Pré-escola - Grátis para Imprimir",
      metaDescription:
        "Folhas de caligrafia de nome para pré-escola grátis, com letras maiores, menos linhas e estilos de linha simples. PDF pronto para imprimir para 3 a 5 anos.",
      h1: "Folhas de Caligrafia de Nome para Pré-escola",
      intro:
        "Folhas de caligrafia de nome para pré-escola, do tamanho de mãos pequenas, com menos linhas e letras maiores.",
      faqs: [
        {
          q: "O que torna estas folhas de caligrafia de nome para pré-escola diferentes?",
          a: "Estas folhas usam menos linhas e traço pontilhado por padrão. Menos linhas significa mais espaço vertical entre as letras, o que é mais fácil para a pegada e o controle motor de uma criança de 3 a 5 anos. O traço pontilhado dá o caminho de traçado mais claro para os primeiros escritores.",
        },
        {
          q: "Para que idade são as folhas de caligrafia de nome para pré-escola?",
          a: "De 3 a 5 anos. A maioria das crianças nessa faixa está aprendendo a segurar o lápis com controle. As linhas maiores dão espaço para trabalhar sem apertar as letras.",
        },
        {
          q: "Meu filho da pré-escola deve usar maiúsculas ou minúsculas?",
          a: "Comece só com maiúsculas. Maiúsculas são formas de linhas retas e curvas, mais fáceis que minúsculas. Quando as maiúsculas estiverem confortáveis, passe para o formato título (primeira letra maiúscula, resto minúsculo).",
        },
        {
          q: "Quantas vezes uma criança da pré-escola deve traçar o nome?",
          a: "Sessões curtas, de cinco a dez minutos, funcionam melhor que longas. Uma ou duas linhas de traçado por dia é suficiente. Não force até o cansaço, que ensina maus hábitos de pegada.",
        },
        {
          q: "Vocês guardam os nomes que escrevo?",
          a: "Não. Os nomes nunca são enviados ao nosso servidor. A folha é gerada apenas no seu navegador.",
        },
      ],
    },
    es: {
      metaTitle: "Hojas de Caligrafía de Nombre para Preescolar - Gratis para Imprimir",
      metaDescription:
        "Hojas de caligrafía de nombre para preescolar gratis, con letras más grandes, menos filas y estilos de línea simples. PDF listo para imprimir para 3 a 5 años.",
      h1: "Hojas de Caligrafía de Nombre para Preescolar",
      intro:
        "Hojas de caligrafía de nombre para preescolar, del tamaño de manos pequeñas, con menos filas y letras más grandes.",
      faqs: [
        {
          q: "¿Qué hace diferentes a estas hojas de caligrafía de nombre para preescolar?",
          a: "Estas hojas usan menos filas y trazo punteado por defecto. Menos filas significa más espacio vertical entre las letras, lo que es más fácil para el agarre y el control motor de un niño de 3 a 5 años. El trazo punteado da el camino de trazado más claro para los primeros escritores.",
        },
        {
          q: "¿Para qué edad son las hojas de caligrafía de nombre para preescolar?",
          a: "De 3 a 5 años. La mayoría de los niños en ese rango están aprendiendo a sujetar el lápiz con control. Las filas más grandes les dan espacio para trabajar sin apretar las letras.",
        },
        {
          q: "¿Mi hijo de preescolar debe usar mayúsculas o minúsculas?",
          a: "Empieza solo con mayúsculas. Las mayúsculas son formas de líneas rectas y curvas, más fáciles que las minúsculas. Cuando las mayúsculas sean cómodas, pasa al formato título (primera letra mayúscula, resto minúscula).",
        },
        {
          q: "¿Cuántas veces debe trazar su nombre un niño de preescolar?",
          a: "Sesiones cortas, de cinco a diez minutos, funcionan mejor que largas. Una o dos filas de trazado por día es suficiente. No fuerces hasta el cansancio, que enseña malos hábitos de agarre.",
        },
        {
          q: "¿Guardan los nombres que escribo?",
          a: "No. Los nombres nunca se envían a nuestro servidor. La hoja se genera solo en tu navegador.",
        },
      ],
    },
    de: {
      metaTitle: "Vorschul-Namensschreib-Arbeitsblätter - Kostenlos zum Ausdrucken",
      metaDescription:
        "Kostenlose Vorschul-Namensschreib-Arbeitsblätter mit größeren Buchstaben, weniger Zeilen und einfachen Linienstilen. Druckfertiges PDF für 3 bis 5 Jahre.",
      h1: "Vorschul-Namensschreib-Arbeitsblätter",
      intro:
        "Vorschul-Namensschreib-Arbeitsblätter in der Größe kleiner Hände, mit weniger Zeilen und größeren Buchstaben.",
      faqs: [
        {
          q: "Was macht diese Vorschul-Namensschreib-Arbeitsblätter anders?",
          a: "Diese Arbeitsblätter verwenden standardmäßig weniger Zeilen und gepunktete Schrift. Weniger Zeilen bedeutet mehr vertikaler Abstand zwischen den Buchstaben, was für Griff und Motorik eines 3- bis 5-jährigen Kindes einfacher ist. Die gepunktete Schrift gibt den klarsten Nachspur-Weg für die ersten Schreiber.",
        },
        {
          q: "Für welches Alter sind Vorschul-Namensschreib-Arbeitsblätter?",
          a: "Für 3 bis 5 Jahre. Die meisten Kinder in diesem Bereich lernen gerade, den Stift kontrolliert zu halten. Die größeren Zeilen geben Raum zum Arbeiten, ohne die Buchstaben zu drängen.",
        },
        {
          q: "Sollte mein Vorschulkind Groß- oder Kleinbuchstaben verwenden?",
          a: "Beginne nur mit Großbuchstaben. Großbuchstaben sind Formen aus geraden Linien und Kurven, einfacher als Kleinbuchstaben. Wenn Großbuchstaben bequem sitzen, wechsle zum Titelformat (erster Buchstabe groß, Rest klein).",
        },
        {
          q: "Wie oft sollte ein Vorschulkind seinen Namen nachspuren?",
          a: "Kurze Einheiten von fünf bis zehn Minuten funktionieren besser als lange. Ein oder zwei Nachspur-Zeilen pro Tag reichen. Dränge nicht bis zur Müdigkeit, das lehrt schlechte Griffgewohnheiten.",
        },
        {
          q: "Speichert ihr die Namen, die ich eingebe?",
          a: "Nein. Namen werden nie an unseren Server gesendet. Das Arbeitsblatt wird nur in deinem Browser erstellt.",
        },
      ],
    },
  },
  "kindergarten-name-tracing": {
    en: {
      metaTitle: "Kindergarten Name Tracing Worksheets - Free",
      metaDescription:
        "Free kindergarten name tracing worksheets with school-style guidelines and fading ink progression. Print-ready PDF, no signup.",
      h1: "Kindergarten Name Tracing Worksheets",
      intro:
        "Kindergarten name tracing worksheets aligned with school handwriting expectations for standard print or Foundation.",
      faqs: [
        {
          q: "Are these kindergarten name tracing worksheets aligned with school standards?",
          a: "Yes. The worksheets support standard print (Zaner-Bloser style) and Foundation, which are the two most common handwriting curricula used in US kindergartens. Choose the style your school teaches using the Style picker.",
        },
        {
          q: "What ink progression is best for kindergarten?",
          a: "Start with Dotted for the earliest learners. Move to Faded once they can follow the shape. Then Solid as a reference row followed by Blank rows for independent writing. This progression is what the Rows, Solid, and Blank inputs let you configure.",
        },
        {
          q: "What age are kindergarten name tracing worksheets for?",
          a: "Ages 5 to 6. Most children in this range can hold a pencil correctly and are learning to write their name with proper letter formation.",
        },
        {
          q: "Do you support Foundation style?",
          a: "Yes. Foundation is available in the Style picker. Foundation uses slanted print with entry and exit strokes, which eases the transition to cursive later.",
        },
        {
          q: "Do you store the names I type?",
          a: "No. Names are never sent to our server. The worksheet is rendered in your browser only.",
        },
      ],
    },
    pt: {
      metaTitle: "Folhas de Caligrafia de Nome para Jardim de Infância - Grátis",
      metaDescription:
        "Folhas de caligrafia de nome para jardim de infância grátis, com linhas de estilo escolar e progressão de traço desbotado. PDF pronto para imprimir, sem cadastro.",
      h1: "Folhas de Caligrafia de Nome para Jardim de Infância",
      intro:
        "Folhas de caligrafia de nome para jardim de infância alinhadas com as expectativas escolares de caligrafia para impresso padrão ou Foundation.",
      faqs: [
        {
          q: "Estas folhas de caligrafia de nome para jardim de infância estão alinhadas com os padrões escolares?",
          a: "Sim. As folhas suportam impresso padrão (estilo Zaner-Bloser) e Foundation, os dois currículos de caligrafia mais comuns nos jardins de infância dos EUA. Escolha o estilo que sua escola ensina usando o seletor de Estilo.",
        },
        {
          q: "Qual progressão de traço é melhor para o jardim de infância?",
          a: "Comece com Pontilhado para os primeiros aprendizes. Passe para Desbotado quando conseguirem seguir a forma. Depois Sólido como linha de referência seguida de linhas Em branco para escrita independente. Essa progressão é o que os campos Linhas, Sólido e Em branco permitem configurar.",
        },
        {
          q: "Para que idade são as folhas de caligrafia de nome para jardim de infância?",
          a: "De 5 a 6 anos. A maioria das crianças nessa faixa consegue segurar o lápis corretamente e está aprendendo a escrever o nome com formação correta das letras.",
        },
        {
          q: "Vocês suportam o estilo Foundation?",
          a: "Sim. O Foundation está disponível no seletor de Estilo. O Foundation usa impresso inclinado com traços de entrada e saída, o que facilita a transição para cursiva depois.",
        },
        {
          q: "Vocês guardam os nomes que escrevo?",
          a: "Não. Os nomes nunca são enviados ao nosso servidor. A folha é gerada apenas no seu navegador.",
        },
      ],
    },
    es: {
      metaTitle: "Hojas de Caligrafía de Nombre para Jardín de Infancia - Gratis",
      metaDescription:
        "Hojas de caligrafía de nombre para jardín de infancia gratis, con líneas de estilo escolar y progresión de trazo desvanecido. PDF listo para imprimir, sin registro.",
      h1: "Hojas de Caligrafía de Nombre para Jardín de Infancia",
      intro:
        "Hojas de caligrafía de nombre para jardín de infancia alineadas con las expectativas escolares de caligrafía para imprenta estándar o Foundation.",
      faqs: [
        {
          q: "¿Estas hojas de caligrafía de nombre para jardín de infancia están alineadas con los estándares escolares?",
          a: "Sí. Las hojas admiten imprenta estándar (estilo Zaner-Bloser) y Foundation, los dos currículos de caligrafía más comunes en los jardines de infancia de EE. UU. Elige el estilo que enseña tu escuela con el selector de Estilo.",
        },
        {
          q: "¿Qué progresión de trazo es mejor para jardín de infancia?",
          a: "Empieza con Punteado para los primeros aprendices. Pasa a Desvanecido cuando puedan seguir la forma. Luego Sólido como fila de referencia seguido de filas En blanco para escritura independiente. Esa progresión es lo que los campos Filas, Sólido y En blanco te permiten configurar.",
        },
        {
          q: "¿Para qué edad son las hojas de caligrafía de nombre para jardín de infancia?",
          a: "De 5 a 6 años. La mayoría de los niños en ese rango puede sujetar el lápiz correctamente y está aprendiendo a escribir su nombre con formación correcta de las letras.",
        },
        {
          q: "¿Admiten el estilo Foundation?",
          a: "Sí. El Foundation está disponible en el selector de Estilo. El Foundation usa imprenta inclinada con trazos de entrada y salida, lo que facilita la transición a cursiva después.",
        },
        {
          q: "¿Guardan los nombres que escribo?",
          a: "No. Los nombres nunca se envían a nuestro servidor. La hoja se genera solo en tu navegador.",
        },
      ],
    },
    de: {
      metaTitle: "Kindergarten-Namensschreib-Arbeitsblätter - Kostenlos",
      metaDescription:
        "Kostenlose Kindergarten-Namensschreib-Arbeitsblätter mit schulischen Linien und verblassender Strich-Progression. Druckfertiges PDF, keine Anmeldung.",
      h1: "Kindergarten-Namensschreib-Arbeitsblätter",
      intro:
        "Kindergarten-Namensschreib-Arbeitsblätter, ausgerichtet an den schulischen Schreiberwartungen für Standard-Druckschrift oder Foundation.",
      faqs: [
        {
          q: "Sind diese Kindergarten-Namensschreib-Arbeitsblätter an Schulstandards ausgerichtet?",
          a: "Ja. Die Arbeitsblätter unterstützen Standard-Druckschrift (Zaner-Bloser-Stil) und Foundation, die zwei häufigsten Schreib-Lehrpläne in US-Kindergärten. Wähle den Stil, den deine Schule lehrt, über die Stil-Auswahl.",
        },
        {
          q: "Welche Strich-Progression ist für den Kindergarten am besten?",
          a: "Beginne mit Gepunktet für die ersten Lernenden. Wechsle zu Verblasst, sobald sie der Form folgen können. Dann Durchgezogen als Referenzzeile gefolgt von Leer-Zeilen für eigenständiges Schreiben. Diese Progression lässt sich über die Felder Zeilen, Ausgefüllt und Leer einstellen.",
        },
        {
          q: "Für welches Alter sind Kindergarten-Namensschreib-Arbeitsblätter?",
          a: "Für 5 bis 6 Jahre. Die meisten Kinder in diesem Bereich können den Stift richtig halten und lernen, ihren Namen mit korrekter Buchstabenbildung zu schreiben.",
        },
        {
          q: "Unterstützt ihr den Foundation-Stil?",
          a: "Ja. Foundation ist in der Stil-Auswahl verfügbar. Foundation nutzt geneigte Druckschrift mit Ein- und Ausgangsstrichen, was den späteren Übergang zur Schreibschrift erleichtert.",
        },
        {
          q: "Speichert ihr die Namen, die ich eingebe?",
          a: "Nein. Namen werden nie an unseren Server gesendet. Das Arbeitsblatt wird nur in deinem Browser erstellt.",
        },
      ],
    },
  },
  "printable-name-tracing": {
    en: {
      metaTitle: "Printable Name Tracing Worksheets - Free A4 Letter",
      metaDescription:
        "Download printable name tracing worksheets in A4 and US Letter. Print at home or send to a print shop. Free, no signup.",
      h1: "Printable Name Tracing Worksheets",
      intro:
        "Printable name tracing worksheets in both A4 and US Letter, at print quality with no scaling needed.",
      faqs: [
        {
          q: "What paper sizes do these printable name tracing worksheets support?",
          a: "Both A4 (210mm x 297mm, used in the UK, Europe, Australia) and US Letter (8.5in x 11in, used in the US, Canada) are supported. Pick the size from the Paper dropdown above and the worksheet is laid out at the correct dimensions.",
        },
        {
          q: "Will the printable worksheet fit at 100 percent scale?",
          a: "Yes. The worksheet is laid out at the exact paper size. When you print, set the printer scaling to Actual Size or 100 percent to match. Scaling to Fit To Page shrinks the whole worksheet slightly and the letter size shrinks too.",
        },
        {
          q: "Can I send these to a print shop?",
          a: "Yes. Print to PDF and send the file to any print shop. The PDF is a standard A4 or US Letter document, so a print shop can print it without special handling. Ask for 100 percent scale, no fit to page.",
        },
        {
          q: "Which paper size should I choose?",
          a: "If you live in the US or Canada, choose US Letter. If you live in the UK, Ireland, Europe, Australia, or New Zealand, choose A4. If your printer has both trays loaded, either works, but pick the one that matches the paper you physically have.",
        },
        {
          q: "Do you store the names I type?",
          a: "No. Names are never sent to our server. The worksheet is rendered in your browser only.",
        },
      ],
    },
    pt: {
      metaTitle: "Folhas de Caligrafia de Nome para Imprimir - A4 e Carta Grátis",
      metaDescription:
        "Baixe folhas de caligrafia de nome para imprimir em A4 e Carta (EUA). Imprima em casa ou envie a uma gráfica. Grátis, sem cadastro.",
      h1: "Folhas de Caligrafia de Nome para Imprimir",
      intro:
        "Folhas de caligrafia de nome para imprimir em A4 e Carta (EUA), com qualidade de impressão e sem necessidade de redimensionar.",
      faqs: [
        {
          q: "Quais tamanhos de papel estas folhas de caligrafia de nome para imprimir suportam?",
          a: "A4 (210mm x 297mm, usado no Reino Unido, Europa e Austrália) e Carta (EUA) (8,5in x 11in, usado nos EUA e Canadá) são suportados. Escolha o tamanho no menu Papel acima e a folha é montada nas dimensões corretas.",
        },
        {
          q: "A folha para imprimir caberá em escala de 100 por cento?",
          a: "Sim. A folha é montada no tamanho exato do papel. Ao imprimir, defina a escala da impressora para Tamanho Real ou 100 por cento para corresponder. Reduzir para Ajustar à Página encolhe a folha inteira e o tamanho da letra também.",
        },
        {
          q: "Posso enviar estas folhas a uma gráfica?",
          a: "Sim. Imprima em PDF e envie o arquivo a qualquer gráfica. O PDF é um documento A4 ou Carta padrão, então a gráfica pode imprimir sem tratamento especial. Peça escala de 100 por cento, sem ajustar à página.",
        },
        {
          q: "Qual tamanho de papel devo escolher?",
          a: "Se você mora nos EUA ou Canadá, escolha Carta (EUA). Se mora no Reino Unido, Irlanda, Europa, Austrália ou Nova Zelândia, escolha A4. Se sua impressora tem as duas bandejas, qualquer um funciona, mas escolha o que combina com o papel que você tem fisicamente.",
        },
        {
          q: "Vocês guardam os nomes que escrevo?",
          a: "Não. Os nomes nunca são enviados ao nosso servidor. A folha é gerada apenas no seu navegador.",
        },
      ],
    },
    es: {
      metaTitle: "Hojas de Caligrafía de Nombre para Imprimir - A4 y Carta Gratis",
      metaDescription:
        "Descarga hojas de caligrafía de nombre para imprimir en A4 y Carta (EE. UU.). Imprime en casa o envía a una imprenta. Gratis, sin registro.",
      h1: "Hojas de Caligrafía de Nombre para Imprimir",
      intro:
        "Hojas de caligrafía de nombre para imprimir en A4 y Carta (EE. UU.), con calidad de impresión y sin necesidad de redimensionar.",
      faqs: [
        {
          q: "¿Qué tamaños de papel admiten estas hojas de caligrafía de nombre para imprimir?",
          a: "A4 (210mm x 297mm, usado en Reino Unido, Europa y Australia) y Carta (EE. UU.) (8,5in x 11in, usado en EE. UU. y Canadá) son compatibles. Elige el tamaño en el menú Papel de arriba y la hoja se compone en las dimensiones correctas.",
        },
        {
          q: "¿La hoja para imprimir cabrá a escala de 100 por ciento?",
          a: "Sí. La hoja se compone en el tamaño exacto del papel. Al imprimir, ajusta la escala de la impresora a Tamaño real o 100 por ciento para que coincida. Reducir a Ajustar a la página encoge toda la hoja y el tamaño de la letra también.",
        },
        {
          q: "¿Puedo enviar estas hojas a una imprenta?",
          a: "Sí. Imprime a PDF y envía el archivo a cualquier imprenta. El PDF es un documento A4 o Carta estándar, así que la imprenta puede imprimirlo sin manejo especial. Pide escala de 100 por ciento, sin ajustar a la página.",
        },
        {
          q: "¿Qué tamaño de papel debo elegir?",
          a: "Si vives en EE. UU. o Canadá, elige Carta (EE. UU.). Si vives en Reino Unido, Irlanda, Europa, Australia o Nueva Zelanda, elige A4. Si tu impresora tiene ambas bandejas cargadas, cualquiera funciona, pero elige el que coincida con el papel que tienes físicamente.",
        },
        {
          q: "¿Guardan los nombres que escribo?",
          a: "No. Los nombres nunca se envían a nuestro servidor. La hoja se genera solo en tu navegador.",
        },
      ],
    },
    de: {
      metaTitle: "Druckbare Namensschreib-Arbeitsblätter - A4 und Letter kostenlos",
      metaDescription:
        "Lade druckbare Namensschreib-Arbeitsblätter in A4 und US Letter herunter. Drucke zu Hause oder sende sie an eine Druckerei. Kostenlos, keine Anmeldung.",
      h1: "Druckbare Namensschreib-Arbeitsblätter",
      intro:
        "Druckbare Namensschreib-Arbeitsblätter in A4 und US Letter, in Druckqualität und ohne Skalierung.",
      faqs: [
        {
          q: "Welche Papierformate unterstützen diese druckbaren Namensschreib-Arbeitsblätter?",
          a: "A4 (210mm x 297mm, verwendet in Großbritannien, Europa und Australien) und US Letter (8,5in x 11in, verwendet in den USA und Kanada) werden unterstützt. Wähle das Format im Papier-Menü oben, und das Arbeitsblatt wird in den richtigen Abmessungen angelegt.",
        },
        {
          q: "Passt das druckbare Arbeitsblatt bei 100 Prozent Skalierung?",
          a: "Ja. Das Arbeitsblatt ist in der exakten Papiergröße angelegt. Beim Drucken setze die Drucker-Skalierung auf Tatsächliche Größe oder 100 Prozent. An Seite anpassen verkleinert das gesamte Arbeitsblatt und damit auch die Buchstabengröße.",
        },
        {
          q: "Kann ich diese an eine Druckerei senden?",
          a: "Ja. Drucke als PDF und sende die Datei an eine beliebige Druckerei. Das PDF ist ein Standard-A4- oder US-Letter-Dokument, sodass die Druckerei es ohne Sonderbehandlung drucken kann. Bitte um 100 Prozent Skalierung, ohne An-Seite-anpassen.",
        },
        {
          q: "Welches Papierformat sollte ich wählen?",
          a: "Wenn du in den USA oder Kanada lebst, wähle US Letter. Wenn du in Großbritannien, Irland, Europa, Australien oder Neuseeland lebst, wähle A4. Wenn dein Drucker beide Fächer geladen hat, funktioniert beides, aber wähle das Format, das zum tatsächlich vorhandenen Papier passt.",
        },
        {
          q: "Speichert ihr die Namen, die ich eingebe?",
          a: "Nein. Namen werden nie an unseren Server gesendet. Das Arbeitsblatt wird nur in deinem Browser erstellt.",
        },
      ],
    },
  },
};

export function getToolContent(slug: string, locale: string): ToolContent {
  const byLocale = CONTENT[slug];
  if (!byLocale) throw new Error(`No tool content for slug: ${slug}`);
  return byLocale[locale] ?? byLocale.en;
}

const COMMON: Record<string, { faqHeading: string; moreHeading: string }> = {
  en: { faqHeading: "Frequently Asked Questions", moreHeading: "More tracing worksheets" },
  pt: { faqHeading: "Perguntas Frequentes", moreHeading: "Mais folhas de caligrafia" },
  es: { faqHeading: "Preguntas Frecuentes", moreHeading: "Más hojas de caligrafía" },
  de: { faqHeading: "Häufig gestellte Fragen", moreHeading: "Weitere Schreib-Arbeitsblätter" },
};

export function getCommonContent(
  locale: string,
): { faqHeading: string; moreHeading: string } {
  return COMMON[locale] ?? COMMON.en;
}

export interface ToolCard {
  slug: string;
  label: string;
  description: string;
}

const TOOL_ORDER = [
  "name-tracing",
  "letter-tracing",
  "number-tracing",
  "cursive-name-tracing",
  "dotted-name-tracing",
  "name-tracing-with-lines",
  "preschool-name-tracing",
  "kindergarten-name-tracing",
  "printable-name-tracing",
];

const TOOL_CARDS: Record<string, Record<string, { label: string; description: string }>> = {
  "name-tracing": {
    en: { label: "Name Tracing", description: "Type any name and print a dotted worksheet with writing guides in seconds." },
    pt: { label: "Caligrafia de Nomes", description: "Digite qualquer nome e imprima uma folha pontilhada com linhas de escrita em segundos." },
    es: { label: "Caligrafía de Nombres", description: "Escribe cualquier nombre e imprime una hoja punteada con líneas de escritura en segundos." },
    de: { label: "Namensschreiben", description: "Gib einen Namen ein und drucke in Sekunden ein gepunktetes Arbeitsblatt mit Schreiblinien." },
  },
  "letter-tracing": {
    en: { label: "Letter Tracing", description: "A to Z worksheets for every letter of the alphabet." },
    pt: { label: "Caligrafia de Letras", description: "Folhas de A a Z para cada letra do alfabeto." },
    es: { label: "Caligrafía de Letras", description: "Hojas de A a Z para cada letra del alfabeto." },
    de: { label: "Buchstabenschreiben", description: "Arbeitsblätter von A bis Z für jeden Buchstaben des Alphabets." },
  },
  "number-tracing": {
    en: { label: "Number Tracing", description: "Number formation practice for every digit 0 through 9." },
    pt: { label: "Caligrafia de Números", description: "Prática de formação de números para cada dígito de 0 a 9." },
    es: { label: "Caligrafía de Números", description: "Práctica de formación de números para cada dígito de 0 a 9." },
    de: { label: "Zahlenschreiben", description: "Zahlenschreib-Übung für jede Ziffer von 0 bis 9." },
  },
  "cursive-name-tracing": {
    en: { label: "Cursive Name Tracing", description: "Joined cursive with correct entry and exit strokes." },
    pt: { label: "Caligrafia Cursiva de Nome", description: "Cursiva ligada com traços corretos de entrada e saída." },
    es: { label: "Caligrafía Cursiva de Nombre", description: "Cursiva ligada con trazos correctos de entrada y salida." },
    de: { label: "Schreibschrift-Namensschreiben", description: "Verbundene Schreibschrift mit korrekten Ein- und Ausgangsstrichen." },
  },
  "dotted-name-tracing": {
    en: { label: "Dotted Name Tracing", description: "Soft dotted outlines built for the earliest learners." },
    pt: { label: "Caligrafia Pontilhada de Nome", description: "Contornos pontilhados suaves feitos para os primeiros aprendizes." },
    es: { label: "Caligrafía Punteada de Nombre", description: "Contornos punteados suaves hechos para los primeros aprendices." },
    de: { label: "Gepunktetes Namensschreiben", description: "Weiche gepunktete Umrisse für die jüngsten Lernenden." },
  },
  "name-tracing-with-lines": {
    en: { label: "Name Tracing With Lines", description: "Top, mid, and baseline guides teach where letters sit." },
    pt: { label: "Caligrafia de Nome com Linhas", description: "Linhas de topo, meio e base ensinam onde as letras ficam." },
    es: { label: "Caligrafía de Nombre con Líneas", description: "Líneas superior, media y base enseñan dónde se ubican las letras." },
    de: { label: "Namensschreiben mit Linien", description: "Ober-, Mittel- und Grundlinien zeigen, wo die Buchstaben sitzen." },
  },
  "preschool-name-tracing": {
    en: { label: "Preschool Name Tracing", description: "Fewer rows and larger letters sized for little hands." },
    pt: { label: "Caligrafia de Nome Pré-escolar", description: "Menos linhas e letras maiores, do tamanho de mãos pequenas." },
    es: { label: "Caligrafía de Nombre Preescolar", description: "Menos filas y letras más grandes, del tamaño de manos pequeñas." },
    de: { label: "Vorschul-Namensschreiben", description: "Weniger Zeilen und größere Buchstaben in der Größe kleiner Hände." },
  },
  "kindergarten-name-tracing": {
    en: { label: "Kindergarten Name Tracing", description: "Worksheets aligned with school handwriting expectations." },
    pt: { label: "Caligrafia de Nome do Jardim", description: "Folhas alinhadas com as expectativas escolares de caligrafia." },
    es: { label: "Caligrafía de Nombre de Jardín", description: "Hojas alineadas con las expectativas escolares de caligrafía." },
    de: { label: "Kindergarten-Namensschreiben", description: "Arbeitsblätter, ausgerichtet an den schulischen Schreiberwartungen." },
  },
  "printable-name-tracing": {
    en: { label: "Printable Name Tracing", description: "Print-ready A4 and US Letter sheets at full quality." },
    pt: { label: "Caligrafia de Nome para Imprimir", description: "Folhas A4 e Carta prontas para imprimir em qualidade total." },
    es: { label: "Caligrafía de Nombre para Imprimir", description: "Hojas A4 y Carta listas para imprimir a plena calidad." },
    de: { label: "Druckbares Namensschreiben", description: "Druckfertige A4- und US-Letter-Blätter in voller Qualität." },
  },
};

export function getToolCards(locale: string): ToolCard[] {
  return TOOL_ORDER.map((slug) => {
    const card = TOOL_CARDS[slug][locale] ?? TOOL_CARDS[slug].en;
    return { slug, label: card.label, description: card.description };
  });
}

export interface AboutContent {
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
  trustFree: string;
  trustNoSignup: string;
  trustPrint: string;
  toolsHeading: string;
  toolsSubtitle: string;
  featuresHeading: string;
  featuresSubtitle: string;
  howHeading: string;
  whyHeading: string;
  featuredHeading: string;
  ctaHeading: string;
  ctaSubtitle: string;
  ctaButton: string;
  features: { title: string; description: string }[];
  steps: { step: string; title: string; description: string }[];
  whyUs: string[];
}

const ABOUT: Record<string, AboutContent> = {
  en: {
    heroEyebrow: "Free name tracing worksheet generator",
    heroTitle: "Print a tracing worksheet for any name, in seconds",
    heroSubtitle:
      "Custom Name Tracing builds printable name, letter, and number tracing worksheets for parents, teachers, and homeschoolers. Free, no signup, no email.",
    ctaPrimary: "Make a name worksheet",
    ctaSecondary: "Letter tracing A-Z",
    trustFree: "Free forever",
    trustNoSignup: "No signup",
    trustPrint: "Print at home",
    toolsHeading: "Every worksheet tool, in one place",
    toolsSubtitle: "Nine purpose-built generators share the same clean guidelines and print quality.",
    featuresHeading: "Full control over every worksheet",
    featuresSubtitle: "The generator is built around real classroom needs, not a single fixed template.",
    howHeading: "How it works",
    whyHeading: "Why parents and teachers choose Custom Name Tracing",
    featuredHeading: "Featured on",
    ctaHeading: "Make your first worksheet now",
    ctaSubtitle: "Type a name, pick a style, and print. It takes less than a minute and costs nothing.",
    ctaButton: "Start tracing free",
    features: [
      { title: "Three letter styles", description: "Print, Cursive, and Foundation. Switch styles for the same name." },
      { title: "Five ink styles", description: "Dotted, Outline, Faded, Solid, and Blank for any skill level." },
      { title: "Three guideline styles", description: "Standard, Blue-Red-Blue, and Sky-Grass-Worm writing lines." },
      { title: "Two paper sizes", description: "US Letter and A4, so it prints correctly wherever you are." },
      { title: "Adjustable rows", description: "Add solid reference rows and blank practice rows per page." },
      { title: "Instant output", description: "Preview in the browser and print immediately. No account needed." },
    ],
    steps: [
      { step: "1", title: "Type a name", description: "Enter any name, or switch to letters and numbers." },
      { step: "2", title: "Pick a style", description: "Choose letter style, ink, guidelines, and paper size." },
      { step: "3", title: "Preview instantly", description: "Watch the worksheet update live as you make changes." },
      { step: "4", title: "Print and trace", description: "Print from your browser and let the child trace away." },
    ],
    whyUs: [
      "Free to use, with no signup and no email gate.",
      "Names never leave the browser. Nothing is sent to our server.",
      "Real handwriting fonts under the SIL Open Font License.",
      "Print-ready A4 and US Letter sizing, no scaling required.",
      "Built for parents, teachers, and homeschoolers alike.",
      "Correct letter shapes and stroke order, checked by teachers.",
    ],
  },
  pt: {
    heroEyebrow: "Gerador gratuito de folhas de caligrafia de nome",
    heroTitle: "Imprima uma folha de caligrafia para qualquer nome, em segundos",
    heroSubtitle:
      "O Custom Name Tracing cria folhas de caligrafia de nome, letra e número para imprimir, para pais, professores e educadores. Grátis, sem cadastro, sem e-mail.",
    ctaPrimary: "Criar folha de nome",
    ctaSecondary: "Caligrafia de letras A-Z",
    trustFree: "Grátis para sempre",
    trustNoSignup: "Sem cadastro",
    trustPrint: "Imprima em casa",
    toolsHeading: "Todas as ferramentas de folha, em um só lugar",
    toolsSubtitle: "Nove geradores feitos para isso compartilham as mesmas linhas limpas e qualidade de impressão.",
    featuresHeading: "Controle total sobre cada folha",
    featuresSubtitle: "O gerador é feito para necessidades reais de sala de aula, não um modelo fixo.",
    howHeading: "Como funciona",
    whyHeading: "Por que pais e professores escolhem o Custom Name Tracing",
    featuredHeading: "Apresentado em",
    ctaHeading: "Faça sua primeira folha agora",
    ctaSubtitle: "Digite um nome, escolha um estilo e imprima. Leva menos de um minuto e não custa nada.",
    ctaButton: "Comece a traçar grátis",
    features: [
      { title: "Três estilos de letra", description: "Impresso, Cursivo e Foundation. Alterne estilos para o mesmo nome." },
      { title: "Cinco estilos de traço", description: "Pontilhado, Contorno, Desbotado, Sólido e Em branco para qualquer nível." },
      { title: "Três estilos de linha", description: "Linhas de escrita Padrão, Azul-Vermelho-Azul e Céu-Grama-Minhoca." },
      { title: "Dois tamanhos de papel", description: "Carta (EUA) e A4, para imprimir corretamente onde você estiver." },
      { title: "Linhas ajustáveis", description: "Adicione linhas de referência sólidas e linhas em branco por página." },
      { title: "Resultado instantâneo", description: "Veja a prévia no navegador e imprima imediatamente. Sem conta." },
    ],
    steps: [
      { step: "1", title: "Digite um nome", description: "Digite qualquer nome ou mude para letras e números." },
      { step: "2", title: "Escolha um estilo", description: "Escolha estilo de letra, traço, linhas e tamanho de papel." },
      { step: "3", title: "Veja na hora", description: "Veja a folha atualizar ao vivo enquanto você muda." },
      { step: "4", title: "Imprima e trace", description: "Imprima do navegador e deixe a criança traçar." },
    ],
    whyUs: [
      "Grátis, sem cadastro e sem porta de e-mail.",
      "Os nomes nunca saem do navegador. Nada é enviado ao nosso servidor.",
      "Fontes de caligrafia reais sob a SIL Open Font License.",
      "Tamanhos A4 e Carta prontos para imprimir, sem redimensionar.",
      "Feito para pais, professores e educadores.",
      "Formas e ordem de traço corretas, verificadas por professores.",
    ],
  },
  es: {
    heroEyebrow: "Generador gratuito de hojas de caligrafía de nombre",
    heroTitle: "Imprime una hoja de caligrafía para cualquier nombre, en segundos",
    heroSubtitle:
      "Custom Name Tracing crea hojas de caligrafía de nombre, letra y número para imprimir, para padres, maestros y educadores en casa. Gratis, sin registro, sin correo.",
    ctaPrimary: "Crear hoja de nombre",
    ctaSecondary: "Caligrafía de letras A-Z",
    trustFree: "Gratis para siempre",
    trustNoSignup: "Sin registro",
    trustPrint: "Imprime en casa",
    toolsHeading: "Todas las herramientas de hojas, en un solo lugar",
    toolsSubtitle: "Nueve generadores comparten las mismas líneas limpias y calidad de impresión.",
    featuresHeading: "Control total sobre cada hoja",
    featuresSubtitle: "El generador está hecho para necesidades reales del aula, no una plantilla fija.",
    howHeading: "Cómo funciona",
    whyHeading: "Por qué padres y maestros eligen Custom Name Tracing",
    featuredHeading: "Destacado en",
    ctaHeading: "Haz tu primera hoja ahora",
    ctaSubtitle: "Escribe un nombre, elige un estilo e imprime. Toma menos de un minuto y no cuesta nada.",
    ctaButton: "Empieza a trazar gratis",
    features: [
      { title: "Tres estilos de letra", description: "Imprenta, Cursiva y Foundation. Cambia de estilo para el mismo nombre." },
      { title: "Cinco estilos de trazo", description: "Punteado, Contorno, Desvanecido, Sólido y En blanco para cualquier nivel." },
      { title: "Tres estilos de línea", description: "Líneas Estándar, Azul-Rojo-Azul y Cielo-Pasto-Gusano." },
      { title: "Dos tamaños de papel", description: "Carta (EE. UU.) y A4, para imprimir correctamente donde estés." },
      { title: "Filas ajustables", description: "Añade filas de referencia sólidas y filas en blanco por página." },
      { title: "Resultado instantáneo", description: "Vista previa en el navegador e imprime de inmediato. Sin cuenta." },
    ],
    steps: [
      { step: "1", title: "Escribe un nombre", description: "Escribe cualquier nombre o cambia a letras y números." },
      { step: "2", title: "Elige un estilo", description: "Elige estilo de letra, trazo, líneas y tamaño de papel." },
      { step: "3", title: "Vista previa al instante", description: "Mira la hoja actualizarse en vivo mientras cambias." },
      { step: "4", title: "Imprime y traza", description: "Imprime desde el navegador y deja que el niño trace." },
    ],
    whyUs: [
      "Gratis, sin registro y sin puerta de correo.",
      "Los nombres nunca salen del navegador. Nada se envía a nuestro servidor.",
      "Fuentes de caligrafía reales bajo la SIL Open Font License.",
      "Tamaños A4 y Carta listos para imprimir, sin redimensionar.",
      "Hecho para padres, maestros y educadores en casa.",
      "Formas y orden de trazo correctos, verificados por maestros.",
    ],
  },
  de: {
    heroEyebrow: "Kostenloser Namensschreib-Arbeitsblatt-Generator",
    heroTitle: "Drucke ein Arbeitsblatt für jeden Namen, in Sekunden",
    heroSubtitle:
      "Custom Name Tracing erstellt druckbare Namens-, Buchstaben- und Zahlen-Arbeitsblätter für Eltern, Lehrer und Homeschooler. Kostenlos, keine Anmeldung, keine E-Mail.",
    ctaPrimary: "Namens-Arbeitsblatt erstellen",
    ctaSecondary: "Buchstabenschreiben A-Z",
    trustFree: "Für immer kostenlos",
    trustNoSignup: "Keine Anmeldung",
    trustPrint: "Zu Hause drucken",
    toolsHeading: "Alle Arbeitsblatt-Tools an einem Ort",
    toolsSubtitle: "Neun spezielle Generatoren teilen dieselben sauberen Linien und dieselbe Druckqualität.",
    featuresHeading: "Volle Kontrolle über jedes Arbeitsblatt",
    featuresSubtitle: "Der Generator ist für echte Klassenraumbedürfnisse gebaut, keine feste Vorlage.",
    howHeading: "So funktioniert es",
    whyHeading: "Warum Eltern und Lehrer Custom Name Tracing wählen",
    featuredHeading: "Vorgestellt auf",
    ctaHeading: "Erstelle jetzt dein erstes Arbeitsblatt",
    ctaSubtitle: "Gib einen Namen ein, wähle einen Stil und drucke. Dauert weniger als eine Minute und kostet nichts.",
    ctaButton: "Kostenlos mit dem Nachspuren starten",
    features: [
      { title: "Drei Schriftstile", description: "Druckschrift, Schreibschrift und Foundation. Wechsle den Stil für denselben Namen." },
      { title: "Fünf Strichstile", description: "Gepunktet, Umriss, Verblasst, Durchgezogen und Leer für jedes Niveau." },
      { title: "Drei Linienstile", description: "Standard-, Blau-Rot-Blau- und Himmel-Gras-Wurm-Schreiblinien." },
      { title: "Zwei Papierformate", description: "US Letter und A4, damit es überall korrekt druckt." },
      { title: "Anpassbare Zeilen", description: "Füge ausgefüllte Referenzzeilen und leere Übungszeilen pro Seite hinzu." },
      { title: "Sofortiges Ergebnis", description: "Vorschau im Browser und sofort drucken. Kein Konto nötig." },
    ],
    steps: [
      { step: "1", title: "Namen eingeben", description: "Gib einen Namen ein oder wechsle zu Buchstaben und Zahlen." },
      { step: "2", title: "Stil wählen", description: "Wähle Schriftstil, Strich, Linien und Papierformat." },
      { step: "3", title: "Sofortige Vorschau", description: "Sieh zu, wie sich das Arbeitsblatt live aktualisiert." },
      { step: "4", title: "Drucken und nachspuren", description: "Drucke aus dem Browser und lass das Kind nachspuren." },
    ],
    whyUs: [
      "Kostenlos nutzbar, ohne Anmeldung und ohne E-Mail-Pflicht.",
      "Namen verlassen nie den Browser. Nichts wird an unseren Server gesendet.",
      "Echte Handschrift-Fonts unter der SIL Open Font License.",
      "Druckfertige A4- und US-Letter-Größen, keine Skalierung nötig.",
      "Gebaut für Eltern, Lehrer und Homeschooler.",
      "Korrekte Buchstabenformen und Strichreihenfolge, von Lehrern geprüft.",
    ],
  },
};

export function getAboutContent(locale: string): AboutContent {
  return ABOUT[locale] ?? ABOUT.en;
}
