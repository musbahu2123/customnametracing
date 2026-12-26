// src/components/TracingGenerator.tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  renderWorksheetHtml,
  type FontSize,
  type Ink,
  type LetterCase,
  type LineStyle,
  type Mode,
  type Style,
  type WorksheetConfig,
} from "@/lib/renderWorksheet";
import { track } from "@/lib/analytics";
import StylePicker from "@/components/StylePicker";
import LineStylePicker from "@/components/LineStylePicker";
import WorksheetPreview from "@/components/WorksheetPreview";
import PrintButton from "@/components/PrintButton";
import DownloadPdfButton from "@/components/DownloadPdfButton";

interface TracingGeneratorProps {
  mode?: Mode;
  initialName?: string;
  defaultStyle?: Style;
  defaultInk?: Ink;
  defaultLineStyle?: LineStyle;
  defaultRows?: number;
  defaultPaper?: "A4" | "Letter";
  defaultFontSize?: FontSize;
  defaultShowGuides?: boolean;
  watermark?: boolean;
}

export default function TracingGenerator({
  mode = "name",
  initialName,
  defaultStyle = "print",
  defaultInk = "dotted",
  defaultLineStyle = "standard",
  defaultRows = 1,
  defaultPaper = "Letter",
  defaultFontSize = "medium",
  defaultShowGuides = true,
  watermark = true,
}: TracingGeneratorProps) {
  const t = useTranslations("generator");
  const tw = useTranslations("worksheet");
  const ta = useTranslations("actions");
  const locale = useLocale();

  const [name, setName] = useState(initialName ?? "Emma");
  const [style, setStyle] = useState<Style>(defaultStyle);
  const [ink, setInk] = useState<Ink>(defaultInk);
  const [lineStyle, setLineStyle] = useState<LineStyle>(defaultLineStyle);
  const [rows, setRows] = useState(defaultRows);
  const [referenceRows, setReferenceRows] = useState(1);
  const [blankRows, setBlankRows] = useState(0);
  const [paper, setPaper] = useState<"A4" | "Letter">(defaultPaper);
  const [fontSize, setFontSize] = useState<FontSize>(defaultFontSize);
  const [showGuides, setShowGuides] = useState(defaultShowGuides);
  const [columns, setColumns] = useState(0); // 0 = auto
  const [repeat, setRepeat] = useState(1);
  const [letterCase, setLetterCase] = useState<LetterCase>("upper");
  const [level, setLevel] = useState<"beginner" | "kindergarten" | "independent">(
    "kindergarten",
  );

  const dottedAllowed = style === "print";

  useEffect(() => {
    if (ink === "dotted" && !dottedAllowed) {
      setInk("solid");
    }
  }, [style, ink, dottedAllowed]);

  const applyPreset = (preset: "beginner" | "kindergarten" | "independent") => {
    setLevel(preset);
    if (preset === "beginner") {
      setFontSize("large");
      setRows(6);
      setReferenceRows(1);
      setBlankRows(1);
    } else if (preset === "kindergarten") {
      setFontSize("medium");
      setRows(6);
      setReferenceRows(1);
      setBlankRows(2);
    } else {
      setFontSize("medium");
      setRows(8);
      setReferenceRows(1);
      setBlankRows(6);
    }
  };
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("name");
    if (fromUrl && fromUrl.length <= 20) {
      setName(fromUrl);
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const trimmed = name.trim();
    if (trimmed) {
      params.set("name", trimmed);
    } else {
      params.delete("name");
    }
    const qs = params.toString();
    const nextUrl = qs
      ? `${window.location.pathname}?${qs}`
      : window.location.pathname;
    window.history.replaceState({}, "", nextUrl);
  }, [name]);

  const sheetTitleKey: string | undefined =
    mode === "name"
      ? tw("sheetTitleName")
      : mode === "words"
        ? tw("sheetTitleWord")
        : mode === "sight-words"
          ? tw("sheetTitleSightWords")
          : undefined;

  const config: WorksheetConfig = useMemo(
    () => ({
      text: name.trim(),
      mode,
      style,
      ink,
      lineStyle,
      rows,
      referenceRows,
      blankRows,
      paper,
      watermark,
      fontSize,
      showGuides,
      columns: columns > 0 ? columns : undefined,
      repeat,
      letterCase,
      locale,
      titleSuffix: tw("titleSuffix"),
      sectionLabels: {
        look: tw("sectionLook"),
        trace: tw("sectionTrace"),
        write: tw("sectionWrite"),
      },
      sheetTitle: sheetTitleKey,
    }),
    [
      name,
      mode,
      style,
      ink,
      lineStyle,
      rows,
      referenceRows,
      blankRows,
      paper,
      watermark,
      fontSize,
      showGuides,
      columns,
      repeat,
      letterCase,
      locale,
      tw,
      sheetTitleKey,
    ],
  );

  const html = useMemo(() => renderWorksheetHtml(config), [config]);

  useEffect(() => {
    const timer = setTimeout(() => {
      track("worksheet_preview_rendered", {
        metadata: {
          mode,
          style,
          ink,
          lineStyle,
          rows,
          paper,
          nameLength: name.trim().length,
        },
      });
    }, 800);
    return () => clearTimeout(timer);
  }, [html, mode, style, ink, lineStyle, rows, paper, name]);

  const handleBeforePrint = () => {
    track("print_dialog_opened", {
      metadata: {
        mode,
        style,
        ink,
        lineStyle,
        rows,
        paper,
        nameLength: name.trim().length,
      },
    });
  };

  const handleEdit = (cells: string[]) => {
    setName(cells.join("").slice(0, 20));
  };

  const aspectRatio = paper === "A4" ? "210 / 297" : "8.5 / 11";

  return (
    <div className="grid md:grid-cols-[2fr_3fr] gap-6 items-start -mx-2 sm:mx-0">
      <div className="space-y-3">
        <div>
          <label
            htmlFor="name-input"
            className="block text-xs font-bold text-ink mb-1"
          >
            {t("name")}
          </label>
          <input
            id="name-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value.slice(0, 20))}
            maxLength={20}
            className="w-full rounded-lg border-2 border-line px-3 py-2 text-base text-ink focus:outline-none focus:border-violet"
            placeholder={t("namePlaceholder")}
          />
        </div>

        <div>
          <label
            htmlFor="level-select"
            className="block text-xs font-bold text-ink mb-1"
          >
            {t("level")}
          </label>
          <select
            id="level-select"
            value={level}
            onChange={(e) =>
              applyPreset(
                e.target.value as "beginner" | "kindergarten" | "independent",
              )
            }
            className="w-full rounded-lg border-2 border-line px-2 py-1.5 text-sm text-ink"
          >
            <option value="beginner">{t("levelBeginner")}</option>
            <option value="kindergarten">{t("levelKindergarten")}</option>
            <option value="independent">{t("levelIndependent")}</option>
          </select>
        </div>

        <div>
          <span className="block text-xs font-bold text-ink mb-1">
            {t("style")}
          </span>
          <StylePicker value={style} onChange={setStyle} />
        </div>

        <div>
          <span className="block text-xs font-bold text-ink mb-1">
            {t("lines")}
          </span>
          <LineStylePicker value={lineStyle} onChange={setLineStyle} />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label
              htmlFor="ink-select"
              className="block text-xs font-bold text-ink mb-1"
            >
              {t("ink")}
            </label>
            <select
              id="ink-select"
              value={ink}
              onChange={(e) => setInk(e.target.value as Ink)}
              className="w-full rounded-lg border-2 border-line px-2 py-1.5 text-sm text-ink"
            >
              <option value="dotted" disabled={!dottedAllowed}>
                {t("inkDotted")}
              </option>
              <option value="outline">{t("inkOutline")}</option>
              <option value="faded">{t("inkFaded")}</option>
              <option value="solid">{t("inkSolid")}</option>
              <option value="blank">{t("inkBlank")}</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="paper-select"
              className="block text-xs font-bold text-ink mb-1"
            >
              {t("paper")}
            </label>
            <select
              id="paper-select"
              value={paper}
              onChange={(e) => setPaper(e.target.value as "A4" | "Letter")}
              className="w-full rounded-lg border-2 border-line px-2 py-1.5 text-sm text-ink"
            >
              <option value="Letter">{t("paperLetter")}</option>
              <option value="A4">{t("paperA4")}</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label
              htmlFor="font-size-select"
              className="block text-xs font-bold text-ink mb-1"
            >
              {t("letterSize")}
            </label>
            <select
              id="font-size-select"
              value={fontSize}
              onChange={(e) => setFontSize(e.target.value as FontSize)}
              className="w-full rounded-lg border-2 border-line px-2 py-1.5 text-sm text-ink"
            >
              <option value="small">{t("letterSizeSmall")}</option>
              <option value="medium">{t("letterSizeMedium")}</option>
              <option value="large">{t("letterSizeLarge")}</option>
            </select>
          </div>
          <div className="flex items-end pb-1.5">
            <label
              htmlFor="show-guides"
              className="flex items-center gap-2 text-sm font-semibold text-ink cursor-pointer"
            >
              <input
                id="show-guides"
                type="checkbox"
                checked={showGuides}
                onChange={(e) => setShowGuides(e.target.checked)}
                className="h-4 w-4 rounded border-line text-violet focus:ring-violet"
              />
              {t("showGuides")}
            </label>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div>
            <label
              htmlFor="rows-input"
              className="block text-xs font-bold text-ink mb-1"
            >
              {t("rows")}
            </label>
            <input
              id="rows-input"
              type="number"
              min={0}
              max={40}
              value={rows}
              onChange={(e) =>
                setRows(Math.max(0, Math.min(40, Number(e.target.value) || 0)))
              }
              className="w-full rounded-lg border-2 border-line px-2 py-1.5 text-sm text-ink"
            />
          </div>
          <div>
            <label
              htmlFor="ref-input"
              className="block text-xs font-bold text-ink mb-1"
            >
              {t("solid")}
            </label>
            <input
              id="ref-input"
              type="number"
              min={0}
              max={40}
              value={referenceRows}
              onChange={(e) =>
                setReferenceRows(
                  Math.max(0, Math.min(40, Number(e.target.value) || 0)),
                )
              }
              className="w-full rounded-lg border-2 border-line px-2 py-1.5 text-sm text-ink"
            />
          </div>
          <div>
            <label
              htmlFor="blank-input"
              className="block text-xs font-bold text-ink mb-1"
            >
              {t("blank")}
            </label>
            <input
              id="blank-input"
              type="number"
              min={0}
              max={40}
              value={blankRows}
              onChange={(e) =>
                setBlankRows(
                  Math.max(0, Math.min(40, Number(e.target.value) || 0)),
                )
              }
              className="w-full rounded-lg border-2 border-line px-2 py-1.5 text-sm text-ink"
            />
          </div>
        </div>

        {(mode === "letters" || mode === "numbers") && (
          <div>
            <label
              htmlFor="columns-input"
              className="block text-xs font-bold text-ink mb-1"
            >
              {t("columns")}
            </label>
            <input
              id="columns-input"
              type="number"
              min={0}
              max={13}
              value={columns}
              onChange={(e) =>
                setColumns(
                  Math.max(0, Math.min(13, Number(e.target.value) || 0)),
                )
              }
              className="w-full rounded-lg border-2 border-line px-2 py-1.5 text-sm text-ink"
              title="0 = auto"
            />
          </div>
        )}

        {(mode === "name" || mode === "words" || mode === "sight-words") && (
          <div>
            <label
              htmlFor="repeat-input"
              className="block text-xs font-bold text-ink mb-1"
            >
              {t("repeat")}
            </label>
            <input
              id="repeat-input"
              type="number"
              min={1}
              max={5}
              value={repeat}
              onChange={(e) =>
                setRepeat(
                  Math.max(1, Math.min(5, Number(e.target.value) || 1)),
                )
              }
              className="w-full rounded-lg border-2 border-line px-2 py-1.5 text-sm text-ink"
            />
          </div>
        )}

        {mode === "letters" && (
          <div>
            <label
              htmlFor="letter-case-select"
              className="block text-xs font-bold text-ink mb-1"
            >
              {t("letterCase")}
            </label>
            <select
              id="letter-case-select"
              value={letterCase}
              onChange={(e) => setLetterCase(e.target.value as LetterCase)}
              className="w-full rounded-lg border-2 border-line px-2 py-1.5 text-sm text-ink"
            >
              <option value="upper">{t("letterCaseUpper")}</option>
              <option value="lower">{t("letterCaseLower")}</option>
              <option value="pairs">{t("letterCasePairs")}</option>
            </select>
          </div>
        )}

        <PrintButton
          iframeRef={iframeRef}
          metadata={{
            mode,
            style,
            ink,
            lineStyle,
            rows,
            paper,
            nameLength: name.trim().length,
          }}
          label={t("print")}
        />

        <DownloadPdfButton config={config} label={ta("download")} />

        <p className="text-xs text-ink-soft">{t("privacyNote")}</p>
      </div>

      <div>
        <WorksheetPreview
          html={html}
          iframeRef={iframeRef}
          onBeforePrint={handleBeforePrint}
          onEdit={handleEdit}
          title={t("previewTitle")}
          style={{ aspectRatio }}
        />
      </div>
    </div>
  );
}