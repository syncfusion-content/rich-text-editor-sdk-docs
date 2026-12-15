import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, pasteCleanupExtension, RichTextEditorUIModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui [extensions]='extensions'></ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, pasteCleanupExtension];
}
