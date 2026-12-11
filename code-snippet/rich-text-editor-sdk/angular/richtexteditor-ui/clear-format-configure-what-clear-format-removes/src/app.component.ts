import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, clearFormatExtension, RichTextEditorUIModel,
    ClearFormatSettingsModel, ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [clearFormatSettings]='clearFormatSettings'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, clearFormatExtension];

    public clearFormatSettings: ClearFormatSettingsModel = { clearInlineFormat: true, clearBlockFormat: true };

    public toolbarSettings: ToolbarSettingsModel = { items: ['Formats', 'Bold', '|', 'ClearFormat'] };
}
