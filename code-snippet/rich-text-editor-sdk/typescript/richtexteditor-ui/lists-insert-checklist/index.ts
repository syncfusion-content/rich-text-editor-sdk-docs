import { RichTextEditorUI, basicExtension, checklistExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, checklistExtension],
    toolbarSettings: { items: ['NumberFormatList', 'BulletFormatList', 'Checklist'] }
});
editor.appendTo('#editor');
