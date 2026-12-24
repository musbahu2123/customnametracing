// src/components/RichTextEditor.tsx
"use client";

import { useEffect, useState } from "react";
import { Editor } from "@tinymce/tinymce-react";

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
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="rounded-card border-2 border-line bg-surface overflow-hidden">
        <div
          className="flex items-center justify-center text-ink-soft text-sm"
          style={{ height }}
        >
          Loading editor...
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-card border-2 border-line bg-surface overflow-hidden">
      <Editor
        tinymceScriptSrc="/tinymce/tinymce.min.js"
        licenseKey={process.env.NEXT_PUBLIC_TINYMCE_API_KEY}
        value={value}
        onEditorChange={onChange}
        init={{
          height,
          menubar: true,
          plugins: [
            "advlist",
            "autolink",
            "lists",
            "link",
            "image",
            "charmap",
            "preview",
            "anchor",
            "searchreplace",
            "visualblocks",
            "code",
            "fullscreen",
            "insertdatetime",
            "media",
            "table",
            "help",
            "wordcount",
          ],
          toolbar:
            "undo redo | blocks | bold italic underline strikethrough | " +
            "forecolor backcolor | alignleft aligncenter alignright alignjustify | " +
            "bullist numlist outdent indent | link image | " +
            "removeformat | code | help",
          content_style: `
            body {
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
              font-size: 15px;
              line-height: 1.7;
              color: #1c1917;
            }
            h1 { font-size: 2em; margin: 0.67em 0; font-weight: 700; color: #1c1917; }
            h2 { font-size: 1.5em; margin: 0.83em 0; font-weight: 700; color: #1c1917; }
            h3 { font-size: 1.25em; margin: 1em 0; font-weight: 600; color: #1c1917; }
            p { margin: 1em 0; }
            ul, ol { padding-left: 2em; margin: 1em 0; }
            a { color: #0d9488; text-decoration: underline; }
            blockquote {
              border-left: 4px solid #0d9488;
              padding-left: 1em;
              margin: 1em 0;
              font-style: italic;
              color: #57534e;
            }
            table { border-collapse: collapse; width: 100%; margin: 1em 0; }
            table, th, td { border: 1px solid #d1fae5; }
            th, td { padding: 0.75em; text-align: left; }
            th { background-color: #f0fdfa; font-weight: 600; }
          `,
          placeholder: placeholder || "Start writing your blog post...",
          branding: false,
          statusbar: true,
          resize: true,
          promotion: false,
          link_context_toolbar: true,
          image_advtab: true,
          base_url: "/tinymce",
          suffix: ".min",
        }}
      />
    </div>
  );
}