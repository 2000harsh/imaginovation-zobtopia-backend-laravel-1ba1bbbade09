import React from 'react';
import { Editor } from '@tinymce/tinymce-react';
import { usePage } from '@inertiajs/react';

interface Props {
  value: string;
  onChange: (val: string) => void;
}

const TinyColorEditor: React.FC<Props> = ({ value, onChange }) => {
  const page = usePage();
  const { tinymceKey } = page.props as any;
  return (
    <Editor
      apiKey={tinymceKey}
      value={value}
      onEditorChange={onChange}
      init={{
        height: 150,
        menubar: false,
        plugins: 'textcolor',
        toolbar: 'forecolor',
        content_style: `
          body {
            font-family:Helvetica,Arial,sans-serif;
            font-size:14px;
          }
        `,
      }}
    />
  );
};

export default TinyColorEditor;
