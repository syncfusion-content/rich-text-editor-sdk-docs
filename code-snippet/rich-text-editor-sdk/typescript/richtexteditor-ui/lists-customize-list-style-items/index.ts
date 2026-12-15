import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    listSettings: {
        numberFormatListItems: [
            { id: 'NumberDecimal', text: '1, 2, 3', command: 'setListStyle', listType: 'decimal' },
            { id: 'NumberUpperRoman', text: 'I, II, III', command: 'setListStyle', listType: 'upper-roman' }
        ],
        bulletFormatListItems: [
            { id: 'BulletDisc', text: 'Disc', command: 'setListStyle', listType: 'disc' },
            { id: 'BulletSquare', text: 'Square', command: 'setListStyle', listType: 'square' }
        ]
    },
    toolbarSettings: { items: ['NumberFormatList', 'BulletFormatList'] }
});
editor.appendTo('#editor');
