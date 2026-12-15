import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    quickToolbarSettings: {
        text: ['Bold', 'Italic', 'Underline', '|', 'Formats', 'Link']
    }
});
editor.appendTo('#editor');
