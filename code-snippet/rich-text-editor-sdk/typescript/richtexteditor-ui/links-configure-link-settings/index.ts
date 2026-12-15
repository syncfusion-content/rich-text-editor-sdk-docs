import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    linkSettings: {
        defaultTarget: '_self',
        linkOnPaste: false,
        allowedProtocols: ['https', 'mailto']
    },
    toolbarSettings: { items: ['Link'] }
});
editor.appendTo('#editor');
