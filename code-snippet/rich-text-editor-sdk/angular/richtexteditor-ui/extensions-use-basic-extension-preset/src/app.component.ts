import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, RichTextEditorUIModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui id='editorA'></ejs-richtexteditor-ui>
        <br />
        <ejs-richtexteditor-ui id='editorB' [extensions]='extensionsB'></ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensionsB: RichTextEditorUIModel['extensions'] = [basicExtension];
}
