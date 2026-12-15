import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    quickToolbarSettings: { link: ['Open', 'Edit', 'Remove'] }
});
editor.appendTo('#editor');
