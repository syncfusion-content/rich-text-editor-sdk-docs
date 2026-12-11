import { Component } from '@angular/core';
import { RichTextEditorUIModule, InteractionSettingsModel } from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [interactionSettings]='interactionSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public interactionSettings: InteractionSettingsModel = { enableTabKeyIndent: false };
}
