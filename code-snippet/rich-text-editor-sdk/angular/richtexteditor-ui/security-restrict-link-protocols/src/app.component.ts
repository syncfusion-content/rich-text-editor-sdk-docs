import { Component } from '@angular/core';
import { RichTextEditorUIModule, LinkSettingsModel } from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui [linkSettings]='linkSettings'></ejs-richtexteditor-ui>`
})
export class AppComponent {
    public linkSettings: LinkSettingsModel = { allowedProtocols: ['https'] };
}
