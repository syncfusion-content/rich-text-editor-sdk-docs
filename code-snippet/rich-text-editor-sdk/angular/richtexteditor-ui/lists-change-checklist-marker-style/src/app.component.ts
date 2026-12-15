import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, checklistExtension, RichTextEditorUIModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [listSettings]='listSettings'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, checklistExtension];

    public listSettings: RichTextEditorUIModel['listSettings'] = { checklistType: 'Circle' };

    public toolbarSettings: ToolbarSettingsModel = { items: ['Checklist'] };
}
