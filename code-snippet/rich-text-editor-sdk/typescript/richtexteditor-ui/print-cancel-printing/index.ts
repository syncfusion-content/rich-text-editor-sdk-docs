import {
    RichTextEditorUI, basicExtension, printExtension, BeforeCommandExecuteEventArgs
} from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, printExtension],
    beforeCommandExecute: (args: BeforeCommandExecuteEventArgs) => {
        if (args.command === 'print' && editor.getText().trim() === '') {
            args.cancel = true;
        }
    }
});
editor.appendTo('#editor');
