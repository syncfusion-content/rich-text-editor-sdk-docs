import { RichTextEditorUI, BeforeCommandExecuteEventArgs, CommandExecutedEventArgs } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    beforeCommandExecute: (args: BeforeCommandExecuteEventArgs) => {
        if (args.command === 'bold' && args.source === 'keyboard') {
            args.cancel = true;
        }
    },
    commandExecuted: (args: CommandExecutedEventArgs) => {
        console.log(`${args.command}: ${args.status}`);
    }
});
editor.appendTo('#editor');
