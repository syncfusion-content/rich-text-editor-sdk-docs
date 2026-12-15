import { Component } from '@angular/core';
import { RichTextEditorUIModule, RichTextEditorUIModel } from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui valueFormat='html' [value]='value'></ejs-richtexteditor-ui>`
})
export class AppComponent {
    public value: RichTextEditorUIModel['value'] = '<p>Sample content</p>';
}
