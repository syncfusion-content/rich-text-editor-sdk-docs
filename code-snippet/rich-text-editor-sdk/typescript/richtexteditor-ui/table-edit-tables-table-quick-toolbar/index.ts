import { RichTextEditorUI, basicExtension, tableExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, tableExtension],
    quickToolbarSettings: {
        table: ['Row', 'Column', '|', 'MergeCells', 'CellBackgroundColor', 'Align', 'VerticalAlign', '|',
            'CellProperties', 'TableProperties', 'Styles', '|', 'Remove']
    },
    toolbarSettings: { items: ['Table'] }
});
editor.appendTo('#editor');
