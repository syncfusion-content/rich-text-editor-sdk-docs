import { Component } from '@angular/core';
import { RichTextEditorUIModule, RichTextEditorUIModel } from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui [keyBindings]='keyBindings'></ejs-richtexteditor-ui>`
})
export class AppComponent {
    public keyBindings: RichTextEditorUIModel['keyBindings'] = {
        bold: 'alt+b',
        redo: 'ctrl+y',
        link: 'ctrl+shift+k'
    };
}
