import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    toolbarSettings: {
        updatedToolbarStatus: (args) => {
            console.log(args.activeMarks, args.blockFormats, args.styles);
        }
    }
});
editor.appendTo('#editor');
