import { L10n } from '@syncfusion/ej2-base';
import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

L10n.load({
    'de-DE': {
        'richtexteditor-ui': {
            undo: 'Rückgängig',
            redo: 'Wiederholen',
            bold: 'Fett',
            italic: 'Kursiv',
            underline: 'Unterstrichen',
            strikethrough: 'Durchgestrichen'
        }
    }
});

const editor: RichTextEditorUI = new RichTextEditorUI({
    locale: 'de-DE',
    toolbarSettings: { items: ['Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough'] }
});
editor.appendTo('#editor');
