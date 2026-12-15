import { RichTextEditorUI, ChangeEventArgs } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    valueFormat: 'html',
    saveInterval: 2000,
    change: (args: ChangeEventArgs) => {
        console.log(args.action, args.value);
    }
});
editor.appendTo('#editor');
