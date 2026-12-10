import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, emojiExtension, RichTextEditorUIModel, EmojiSettingsModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [emojiSettings]='emojiSettings'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, emojiExtension];

    public emojiSettings: EmojiSettingsModel = {
        items: [
            { value: '👍', name: 'Thumbs up', keywords: ['approve', 'ok'], groupBy: 'Reactions' },
            { value: '❤️', name: 'Heart', keywords: ['love'], groupBy: 'Reactions' },
            { value: '✅', name: 'Done', keywords: ['check', 'complete'], groupBy: 'Status' }
        ],
        showRecent: false,
        popupWidth: '320px'
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['EmojiPicker'] };
}
