import { Editor } from '@tinymce/tinymce-react';
import { useRef } from 'react';

// Required TinyMCE assets for self-hosting
import 'tinymce/tinymce';
import 'tinymce/themes/silver';
import 'tinymce/icons/default';
import 'tinymce/plugins/link';
import 'tinymce/plugins/lists';
import 'tinymce/plugins/code';
import 'tinymce/plugins/wordcount';
import 'tinymce/plugins/table';
import 'tinymce/plugins/image';

export default function TinyEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const editorRef = useRef(null);

  return (
    <Editor
      value={value}
      onEditorChange={(newContent) => onChange(newContent)}
      init={{
        height: 500,
        menubar: false,
        plugins: 'lists link image table code wordcount',
        toolbar:
          'undo redo | bold italic underline strikethrough blockquote | ' +
          'alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | ' +
          'link image table | removeformat',
        content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:16px }',
        base_url: '/tinymce', // Make sure you've copied assets here
      }}
    />
  );
}
