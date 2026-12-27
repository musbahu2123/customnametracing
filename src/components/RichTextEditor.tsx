"use client";

import { useEffect, useRef, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";

interface RichTextEditorProps {
  value: string;
  onChange: (content: string) => void;
  placeholder?: string;
  height?: number;
}

export default function RichTextEditor({
  value,
  onChange,
  placeholder,
  height = 500,
}: RichTextEditorProps) {
  const [sourceMode, setSourceMode] = useState(false);
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const editor = useEditor({
    immediatelyRender: false,
    shouldRerenderOnTransaction: true,
    extensions: [
      StarterKit.configure({ link: false }),
      Link.configure({ openOnClick: false }),
      Image,
    ],
    content: value,
    onUpdate: ({ editor }) => onChangeRef.current(editor.getHTML()),
    editorProps: {
      attributes: {
        class: "prose prose-sm max-w-none focus:outline-none p-4 text-ink",
        "aria-label": placeholder || "Blog content",
      },
    },
  });

  useEffect(() => {
    if (!sourceMode && editor && editor.getHTML() !== value) {
      editor.commands.setContent(value, { emitUpdate: false });
    }
  }, [editor, value, sourceMode]);

  if (!editor) {
    return <div className="rounded-card border-2 border-line bg-surface p-4 text-sm text-ink-soft" style={{ minHeight: height }}>Loading editor...</div>;
  }

  const buttonClass = "rounded-lg px-2.5 py-1.5 text-sm font-semibold hover:bg-lilac disabled:opacity-40";
  const addLink = () => {
    const previous = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Link URL", previous || "https://");
    if (url === null) return;
    if (!url.trim()) {
      editor.chain().focus().unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url.trim() }).run();
  };
  const addImage = () => {
    const url = window.prompt("Image URL");
    if (!url?.trim()) return;
    const alt = window.prompt("Image description") || "";
    editor.chain().focus().setImage({ src: url.trim(), alt }).run();
  };
  const toolButton = (label: string, action: () => void, active = false, disabled = false) => (
    <button
      type="button"
      aria-pressed={active}
      disabled={disabled}
      className={buttonClass + (active ? " bg-lilac text-violet" : " text-ink")}
      onMouseDown={(event) => event.preventDefault()}
      onClick={action}
    >
      {label}
    </button>
  );

  return (
    <div className="rounded-card border-2 border-line bg-surface overflow-hidden">
      <div className="flex gap-2 border-b border-line bg-paper p-2" aria-label="Editor mode">
        <button type="button" aria-pressed={!sourceMode} onClick={() => setSourceMode(false)}
          className={sourceMode ? "rounded-lg px-3 py-1.5 text-sm" : "rounded-lg bg-lilac px-3 py-1.5 text-sm font-bold text-violet"}>
          Visual
        </button>
        <button type="button" aria-pressed={sourceMode} onClick={() => setSourceMode(true)}
          className={sourceMode ? "rounded-lg bg-lilac px-3 py-1.5 text-sm font-bold text-violet" : "rounded-lg px-3 py-1.5 text-sm"}>
          HTML
        </button>
      </div>
      {sourceMode && (
        <textarea
          aria-label="HTML source"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          spellCheck={false}
          className="block w-full resize-y bg-surface p-4 font-mono text-sm text-ink focus:outline-none"
          style={{ minHeight: height }}
        />
      )}
      <div hidden={sourceMode}>
      <div role="toolbar" aria-label="Text formatting" className="flex flex-wrap gap-1 border-b border-line bg-paper p-2">
        {toolButton("Undo", () => { editor.chain().focus().undo().run(); }, false, !editor.can().undo())}
        {toolButton("Redo", () => { editor.chain().focus().redo().run(); }, false, !editor.can().redo())}
        {toolButton("Paragraph", () => { editor.chain().focus().setParagraph().run(); }, editor.isActive("paragraph"))}
        {([1, 2, 3] as const).map((level) => (
          <span key={level}>{toolButton("H" + level, () => { editor.chain().focus().toggleHeading({ level }).run(); }, editor.isActive("heading", { level }))}</span>
        ))}
        {toolButton("Bold", () => { editor.chain().focus().toggleBold().run(); }, editor.isActive("bold"))}
        {toolButton("Italic", () => { editor.chain().focus().toggleItalic().run(); }, editor.isActive("italic"))}
        {toolButton("Strike", () => { editor.chain().focus().toggleStrike().run(); }, editor.isActive("strike"))}
        {toolButton("Bullets", () => { editor.chain().focus().toggleBulletList().run(); }, editor.isActive("bulletList"))}
        {toolButton("Numbered list", () => { editor.chain().focus().toggleOrderedList().run(); }, editor.isActive("orderedList"))}
        {toolButton("Quote", () => { editor.chain().focus().toggleBlockquote().run(); }, editor.isActive("blockquote"))}
        {toolButton("Link", addLink, editor.isActive("link"))}
        {toolButton("Image", addImage)}
      </div>
      <div style={{ minHeight: height }}>
        <EditorContent editor={editor} />
      </div>
      </div>
    </div>
  );
}
