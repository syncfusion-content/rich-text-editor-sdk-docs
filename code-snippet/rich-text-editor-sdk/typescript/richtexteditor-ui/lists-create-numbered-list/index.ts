import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    toolbarSettings: { items: ['NumberFormatList', 'BulletFormatList'] }
});
editor.appendTo('#editor');
