import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, BeforeCommandExecuteEventArgs, CommandExecutedEventArgs
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            (beforeCommandExecute)='onBeforeCommandExecute($event)'
            (commandExecuted)='onCommandExecuted($event)'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public onBeforeCommandExecute = (args: BeforeCommandExecuteEventArgs) => {
        if (args.command === 'bold' && args.source === 'keyboard') {
            args.cancel = true;
        }
    };

    public onCommandExecuted = (args: CommandExecutedEventArgs) => {
        console.log(`${args.command}: ${args.status}`);
    };
}
