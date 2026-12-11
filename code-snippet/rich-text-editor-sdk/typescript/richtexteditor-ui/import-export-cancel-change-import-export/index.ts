import {
    RichTextEditorUI, basicExtension, importExportExtension, BeforeCommandExecuteEventArgs
} from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, importExportExtension],
    beforeCommandExecute: (args: BeforeCommandExecuteEventArgs) => {
        if (args.command === 'exportHtml') {
            args.value.fileName = 'Article-' + new Date().toISOString().slice(0, 10) + '.html';
        }
    }
});
editor.appendTo('#editor');
