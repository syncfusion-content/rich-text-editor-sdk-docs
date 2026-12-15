import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, standardExtension, RichTextEditorUIModel, SlashCommandSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [slashCommandSettings]='slashCommandSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [standardExtension];

    public slashCommandSettings: SlashCommandSettingsModel = { popupWidth: '360px', popupHeight: 400 };
}
