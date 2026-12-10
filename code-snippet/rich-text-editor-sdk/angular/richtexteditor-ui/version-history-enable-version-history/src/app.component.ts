import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, standardExtension, versionHistoryExtension, IndexedDbVersionHistoryStorage,
    RichTextEditorUIModel, VersionHistorySettingsModel, ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [versionHistorySettings]='versionHistorySettings'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [standardExtension, versionHistoryExtension];

    public versionHistorySettings: VersionHistorySettingsModel = {
        storage: new IndexedDbVersionHistoryStorage('my-app'),
        documentId: 'article-42',
        user: { id: 'u1', name: 'Alex Morgan' }
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['Bold', 'Italic', '|', 'VersionHistory'] };
}
