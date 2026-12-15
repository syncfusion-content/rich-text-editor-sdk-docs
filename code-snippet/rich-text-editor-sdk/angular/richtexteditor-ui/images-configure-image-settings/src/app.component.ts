import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, imageExtension, RichTextEditorUIModel, ImageSettingsModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [imageSettings]='imageSettings'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, imageExtension];

    public imageSettings: ImageSettingsModel = {
        allowedTypes: ['.png', '.jpg'],
        maxFileSize: 5000000,
        saveFormat: 'Base64',
        display: 'break',
        dimension: { width: 600, height: 'auto', maxWidth: 800 }
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['Image'] };
}
