import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, markdownExtension, RichTextEditorUIModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            valueFormat='markdown'
            [value]='value'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, markdownExtension];

    public value: RichTextEditorUIModel['value'] = '## Release notes\n\nThe editor stores content as **Markdown**.';
}
