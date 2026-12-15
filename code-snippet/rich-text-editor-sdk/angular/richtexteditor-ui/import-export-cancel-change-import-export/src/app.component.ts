import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, importExportExtension, BeforeCommandExecuteEventArgs,
    RichTextEditorUIModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            (beforeCommandExecute)='onBeforeCommandExecute($event)'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, importExportExtension];

    public onBeforeCommandExecute = (args: BeforeCommandExecuteEventArgs) => {
        if (args.command === 'exportHtml') {
            args.value.fileName = 'Article-' + new Date().toISOString().slice(0, 10) + '.html';
        }
    };
}
