import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    htmlAttributes: { title: 'Article editor', name: 'article' }
});
editor.appendTo('#editor');
