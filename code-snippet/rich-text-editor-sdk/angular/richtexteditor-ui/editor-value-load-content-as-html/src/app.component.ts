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
    public value: RichTextEditorUIModel['value'] = '<h2>Release notes</h2><p>The editor stores content as <strong>HTML</strong>.</p>';
}
