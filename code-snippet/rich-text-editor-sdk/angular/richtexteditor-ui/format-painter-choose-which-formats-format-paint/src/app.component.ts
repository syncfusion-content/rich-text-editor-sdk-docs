import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, standardExtension, RichTextEditorUIModel, FormatPainterSettingsModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [formatPainterSettings]='formatPainterSettings'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [standardExtension];

    public formatPainterSettings: FormatPainterSettingsModel = {
        exclude: { blocks: ['*'], attributes: { textStyle: ['fontSize'] } }
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['FormatPainter'] };
}
