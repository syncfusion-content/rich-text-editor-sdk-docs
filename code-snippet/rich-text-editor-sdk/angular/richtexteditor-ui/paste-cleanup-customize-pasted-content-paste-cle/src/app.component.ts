import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, pasteCleanupExtension, PasteCleanupArgs, RichTextEditorUIModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            (afterPasteCleanup)='onAfterPasteCleanup($event)'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, pasteCleanupExtension];

    public onAfterPasteCleanup = (args: PasteCleanupArgs) => {
        console.log(`Pasted from ${args.pasteSource}`);
        args.value = args.value.replace(/Confidential/g, '');
    };
}
