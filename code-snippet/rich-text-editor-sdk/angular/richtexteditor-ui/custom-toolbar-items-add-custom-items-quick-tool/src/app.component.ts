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
        link: ['Open', 'Edit', 'Remove', '|',
            { actionId: 'shareLink', tooltipText: 'Share link', prefixIcon: 'e-icons e-share' }]
    };
}
