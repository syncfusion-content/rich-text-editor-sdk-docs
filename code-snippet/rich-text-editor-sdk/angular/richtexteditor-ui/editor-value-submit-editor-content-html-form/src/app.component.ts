import { Component } from '@angular/core';
import { RichTextEditorUIModule, RichTextEditorUIModel } from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <form id='articleForm' action='/save' method='post'>
            <ejs-richtexteditor-ui [htmlAttributes]='htmlAttributes'
                [enableFormSupport]='true'
                valueFormat='html'
                [value]='value'>
            </ejs-richtexteditor-ui>
            <button type='submit'>Submit</button>
            <button type='reset'>Reset</button>
        </form>`
})
export class AppComponent {
    public htmlAttributes: { [key: string]: string } = { name: 'article' };
    public value: RichTextEditorUIModel['value'] = '<p>Draft article</p>';
}
