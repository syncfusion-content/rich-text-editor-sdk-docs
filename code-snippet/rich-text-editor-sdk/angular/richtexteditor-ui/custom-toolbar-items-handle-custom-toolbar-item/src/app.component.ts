import { Component, ViewChild } from '@angular/core';
import {
    RichTextEditorUIModule, RichTextEditorUIComponent, ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            #editor
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    @ViewChild('editor') public editorObj?: RichTextEditorUIComponent;

    public toolbarSettings: ToolbarSettingsModel = {
        items: ['Bold', 'Italic', '|',
            { actionId: 'insertSignature', tooltipText: 'Insert signature', prefixIcon: 'e-icons e-signature' }
        ],
        itemClicked: (args) => {
            if (args.item && args.item.id && args.item.id.indexOf('insertSignature') > -1) {
                this.editorObj?.commands().insertContent().content('<p>Best regards,<br>The Support Team</p>').apply();
            }
        }
    };
}
