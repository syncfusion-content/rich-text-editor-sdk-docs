import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    toolbarSettings: { enableFloating: true, floatingOffset: 64 }
});
editor.appendTo('#editor');
