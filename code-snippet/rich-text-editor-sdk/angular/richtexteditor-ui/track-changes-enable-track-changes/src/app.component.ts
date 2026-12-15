import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, standardExtension, trackChangesExtension, RichTextEditorUIModel,
    TrackChangesSettingsModel, ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [trackChangesSettings]='trackChangesSettings'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [standardExtension, trackChangesExtension];

    public trackChangesSettings: TrackChangesSettingsModel = {
        user: { id: 'u1', name: 'Alex Morgan', color: '#2563EB' }
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['Bold', 'Italic', '|', 'TrackChanges'] };
}
