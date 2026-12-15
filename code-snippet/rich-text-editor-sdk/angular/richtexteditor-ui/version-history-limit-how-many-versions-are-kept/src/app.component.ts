import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, IndexedDbVersionHistoryStorage, standardExtension, versionHistoryExtension,
    RichTextEditorUIModel, VersionHistorySettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [versionHistorySettings]='versionHistorySettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [standardExtension, versionHistoryExtension];

    public versionHistorySettings: VersionHistorySettingsModel = {
        storage: new IndexedDbVersionHistoryStorage('my-app'),
        autoSnapshot: { debounceMs: 5000 },
        retention: { enable: true, maxCount: 50 }
    };
}
