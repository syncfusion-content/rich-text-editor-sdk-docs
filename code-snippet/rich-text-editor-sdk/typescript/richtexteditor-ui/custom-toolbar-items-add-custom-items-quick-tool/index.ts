import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    quickToolbarSettings: {
        link: ['Open', 'Edit', 'Remove', '|',
            { actionId: 'shareLink', tooltipText: 'Share link', prefixIcon: 'e-icons e-share' }]
    }
});
editor.appendTo('#editor');
