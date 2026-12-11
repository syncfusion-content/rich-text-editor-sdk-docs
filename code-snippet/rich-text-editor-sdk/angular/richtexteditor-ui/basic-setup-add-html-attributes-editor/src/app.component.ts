import { Component } from '@angular/core';
import { RichTextEditorUIModule, RichTextEditorUIModel } from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui [htmlAttributes]='htmlAttributes'></ejs-richtexteditor-ui>`
})
export class AppComponent {
    public htmlAttributes: RichTextEditorUIModel['htmlAttributes'] = { title: 'Article editor', name: 'article' };
}
