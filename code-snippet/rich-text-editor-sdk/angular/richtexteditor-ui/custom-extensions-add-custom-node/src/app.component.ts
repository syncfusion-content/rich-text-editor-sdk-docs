import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, editorDefineExtension, NodeContent, RichTextEditorUIModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

const noteExtension = editorDefineExtension({
    name: 'note',
    priority: 10,
    nodes: () => [{ name: 'note', group: 'block', content: NodeContent.inline().zeroOrMore() }],
    domSpecs: () => ({ nodes: { note: { toDOM: () => ['div', { class: 'e-note' }, 0] } } })
});

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui [extensions]='extensions'></ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, noteExtension];
}
