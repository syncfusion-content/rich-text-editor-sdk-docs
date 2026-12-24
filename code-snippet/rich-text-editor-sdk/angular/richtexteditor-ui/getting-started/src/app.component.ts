import { Component } from '@angular/core';
import { RichTextEditorUIModule, basicExtension } from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-richtexteditor-ui [extensions]="extensions"></ejs-richtexteditor-ui>`
})
export class App {
    extensions = [basicExtension];
}
