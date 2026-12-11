import { Component, ViewChild } from '@angular/core';
import {
    RichTextEditorUIModule, RichTextEditorUIComponent, standardExtension, SlashCommandItemSelectArgs,
    RichTextEditorUIModel, SlashCommandSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            #editor
            [extensions]='extensions'
            [slashCommandSettings]='slashCommandSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    @ViewChild('editor') public editorObj?: RichTextEditorUIComponent;

    public extensions: RichTextEditorUIModel['extensions'] = [standardExtension];

    public slashCommandSettings: SlashCommandSettingsModel = {
        items: ['Paragraph', 'Heading 1', 'BulletList',
            { text: 'Signature', command: 'signature', iconCss: 'e-icons e-signature', type: 'Custom', description: 'Insert your signature' }
        ],
        itemSelect: (args: SlashCommandItemSelectArgs) => {
            if (args.itemData.command === 'signature') {
                this.editorObj?.commands().insertContent().content('<p>Best regards,<br>Alex</p>').apply();
            }
        }
    };
}
