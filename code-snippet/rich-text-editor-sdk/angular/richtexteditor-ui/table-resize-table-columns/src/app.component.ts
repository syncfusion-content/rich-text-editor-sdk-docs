import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, tableExtension, RichTextEditorUIModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [tableSettings]='tableSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, tableExtension];

    public tableSettings: RichTextEditorUIModel['tableSettings'] = { resize: false };
}
