import { Component } from '@angular/core';
import { RichTextEditorUIModule, RichTextEditorUIModel } from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [quickToolbarSettings]='quickToolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public quickToolbarSettings: RichTextEditorUIModel['quickToolbarSettings'] = {
        text: ['Bold', 'Italic', 'Underline', '|', 'Formats', 'Link']
    };
}
