import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, tableExtension, RichTextEditorUIModel, ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [quickToolbarSettings]='quickToolbarSettings'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, tableExtension];

    public quickToolbarSettings: RichTextEditorUIModel['quickToolbarSettings'] = {
        table: ['Row', 'Column', '|', 'MergeCells', 'CellBackgroundColor', 'Align', 'VerticalAlign', '|',
            'CellProperties', 'TableProperties', 'Styles', '|', 'Remove']
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['Table'] };
}
