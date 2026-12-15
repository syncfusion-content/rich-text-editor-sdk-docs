import { RichTextEditorUI, basicExtension, checklistExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, checklistExtension],
    listSettings: { checklistType: 'Circle' },
    toolbarSettings: { items: ['Checklist'] }
});
editor.appendTo('#editor');
