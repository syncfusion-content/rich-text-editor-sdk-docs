import { RichTextEditorUI, basicExtension, imageExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, imageExtension],
    imageSettings: {
        allowedTypes: ['.png', '.jpg'],
        maxFileSize: 5000000,
        saveFormat: 'Base64',
        display: 'break',
        dimension: { width: 600, height: 'auto', maxWidth: 800 }
    },
    toolbarSettings: { items: ['Image'] }
});
editor.appendTo('#editor');
