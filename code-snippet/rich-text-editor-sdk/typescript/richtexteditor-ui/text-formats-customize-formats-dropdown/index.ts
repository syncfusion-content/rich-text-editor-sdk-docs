import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    format: {
        width: '140px',
        items: [
            { id: 'Paragraph', text: 'Body text', command: 'paragraph' },
            { id: 'Heading 1', text: 'Title', command: 'heading1' },
            { id: 'Heading 2', text: 'Section', command: 'heading2' }
        ]
    },
    toolbarSettings: { items: ['Formats'] }
});
editor.appendTo('#editor');
