import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, EditorDocument, RichTextEditorUIModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

const content: EditorDocument = {
    type: 'document',
    schemaVersion: 1,
    attrs: {},
    marks: [],
    children: [
        { type: 'heading', attrs: { level: 2 }, children: [{ type: 'text', text: 'Release notes' }] },
        {
            type: 'paragraph',
            children: [
                { type: 'text', text: 'The editor stores content as a ' },
                { type: 'text', text: 'JSON document', marks: [{ type: 'bold' }] },
                { type: 'text', text: '.' }
            ]
        }
    ]
};

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui valueFormat='json' [value]='value'></ejs-richtexteditor-ui>`
})
export class AppComponent {
    public value: RichTextEditorUIModel['value'] = content;
}
