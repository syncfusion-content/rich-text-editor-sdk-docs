import { Component, ViewChild } from '@angular/core';
import {
    RichTextEditorUIModule, RichTextEditorUIComponent, basicExtension, printExtension,
    BeforeCommandExecuteEventArgs, RichTextEditorUIModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            #editor
            [extensions]='extensions'
            (beforeCommandExecute)='onBeforeCommandExecute($event)'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    @ViewChild('editor') public editorObj?: RichTextEditorUIComponent;

    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, printExtension];

    public onBeforeCommandExecute = (args: BeforeCommandExecuteEventArgs) => {
        if (args.command === 'print' && this.editorObj?.getText().trim() === '') {
            args.cancel = true;
        }
    };
}
