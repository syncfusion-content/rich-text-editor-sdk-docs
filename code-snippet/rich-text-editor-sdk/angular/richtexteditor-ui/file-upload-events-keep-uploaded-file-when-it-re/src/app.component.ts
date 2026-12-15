import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, standardExtension, FileRemovingEventArgs, RichTextEditorUIModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            (fileRemoving)='onFileRemoving($event)'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [standardExtension];

    public onFileRemoving = (args: FileRemovingEventArgs) => {
        args.cancel = true;
    };
}
