import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, emojiExtension, EmojiItemSelectEventArgs,
    RichTextEditorUIModel, EmojiSettingsModel, ToolbarSettingsModel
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
        itemSelect: (args: EmojiItemSelectEventArgs) => {
            if (args.item.value === '👎') {
                args.cancel = true;
            }
        }
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['EmojiPicker'] };
}
