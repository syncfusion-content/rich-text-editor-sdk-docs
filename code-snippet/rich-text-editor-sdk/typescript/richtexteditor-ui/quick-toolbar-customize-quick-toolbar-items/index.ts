import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    quickToolbarSettings: {
        image: ['AltText', 'Caption', '|', 'Replace', 'Remove'],
        table: ['Row', 'Column', '|', 'MergeCells', 'CellProperties', 'TableProperties', '|', 'Remove']
    }
});
editor.appendTo('#editor');
