import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, standardExtension, BeforeDialogOpenEventArgs, RichTextEditorUIModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

const userCanUpload: boolean = false;

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            (beforeDialogOpen)='onBeforeDialogOpen($event)'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [standardExtension];

    public onBeforeDialogOpen = (args: BeforeDialogOpenEventArgs) => {
        if (args.source === 'Image' && !userCanUpload) {
            args.cancel = true;
        }
    };
}
