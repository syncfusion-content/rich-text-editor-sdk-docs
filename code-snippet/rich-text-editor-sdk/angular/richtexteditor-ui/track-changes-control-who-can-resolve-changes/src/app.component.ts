import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, standardExtension, trackChangesExtension, RichTextEditorUIModel,
    TrackChangesSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

const isReviewer: boolean = false;

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [trackChangesSettings]='trackChangesSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [standardExtension, trackChangesExtension];

    public trackChangesSettings: TrackChangesSettingsModel = {
        user: { id: 'u1', name: 'Alex Morgan' },
        canResolve: (change, action) => action === 'accept' || isReviewer
    };
}
