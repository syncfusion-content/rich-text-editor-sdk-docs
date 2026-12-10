import { RichTextEditorUI, basicExtension, lineHeightExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, lineHeightExtension],
    lineHeight: {
        items: [
            { text: 'Default', value: 'Default' },
            { text: 'Single', value: '1' },
            { text: 'Relaxed', value: '1.6' },
            { text: 'Double', value: '2' }
        ]
    },
    toolbarSettings: { items: ['LineHeight'] }
});
editor.appendTo('#editor');
