import { RichTextEditorUI, basicExtension, fontSizeExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, fontSizeExtension],
    fontSize: {
        width: '80px',
        items: [
            { text: 'Default', value: 'Default' },
            { text: '12', value: '12px' },
            { text: '16', value: '16px' },
            { text: '20', value: '20px' },
            { text: '32', value: '32px' }
        ]
    },
    toolbarSettings: { items: ['FontSize'] }
});
editor.appendTo('#editor');
