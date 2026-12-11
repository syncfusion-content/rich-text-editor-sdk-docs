import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    enableRtl: true,
    locale: 'ar'
});
editor.appendTo('#editor');
