import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, LinkSettingsModel, ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [linkSettings]='linkSettings'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public linkSettings: LinkSettingsModel = {
        defaultTarget: '_self',
        linkOnPaste: false,
        allowedProtocols: ['https', 'mailto']
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['Link'] };
}
