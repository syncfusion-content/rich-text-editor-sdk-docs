import { RichTextEditorUI, basicExtension, calloutExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, calloutExtension],
    toolbarSettings: { items: ['CalloutInfo', 'CalloutWarning', 'CalloutNote'] }
});
editor.appendTo('#editor');
