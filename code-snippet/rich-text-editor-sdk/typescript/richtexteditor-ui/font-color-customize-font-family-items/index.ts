import { RichTextEditorUI, basicExtension, fontFamilyExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, fontFamilyExtension],
    fontFamily: {
        width: '160px',
        items: [
            { text: 'Default', value: 'Default' },
            { text: 'Segoe UI', value: 'Segoe UI' },
            { text: 'Roboto', value: 'Roboto' },
            { text: 'Georgia', value: 'Georgia' }
        ]
    },
    toolbarSettings: { items: ['FontName'] }
});
editor.appendTo('#editor');
