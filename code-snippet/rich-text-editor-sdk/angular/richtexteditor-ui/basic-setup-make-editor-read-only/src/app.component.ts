import { Component } from '@angular/core';
import { RichTextEditorUIModule, RichTextEditorUIModel } from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [readOnly]='true'
            valueFormat='html'
            [value]='value'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public value: RichTextEditorUIModel['value'] = '<p>This content cannot be edited.</p>';
}
