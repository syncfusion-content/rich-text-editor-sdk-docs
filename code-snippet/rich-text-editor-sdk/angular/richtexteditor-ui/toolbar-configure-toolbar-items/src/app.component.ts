import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, standardExtension, RichTextEditorUIModel, ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [standardExtension];

    public toolbarSettings: ToolbarSettingsModel = {
        items: ['Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', '|',
            'Formats', 'FontName', 'FontSize', '|', 'NumberFormatList', 'BulletFormatList', '|', 'Link', 'Image', 'Table']
    };
}
