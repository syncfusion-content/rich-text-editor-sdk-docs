import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, backgroundColorExtension, basicExtension, fontColorExtension,
    RichTextEditorUIModel, FontColorModel, BackgroundColorModel, ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [fontColor]='fontColor'
            [backgroundColor]='backgroundColor'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, fontColorExtension, backgroundColorExtension];

    public fontColor: FontColorModel = {
        default: '#1D4ED8',
        columns: 4,
        modeSwitcher: true,
        preset: { 'Brand': ['#1D4ED8', '#0F766E', '#B45309', '#BE123C', '#111827', '#6B7280', '#FFFFFF', '#000000'] }
    };

    public backgroundColor: BackgroundColorModel = { mode: 'Picker', showRecentColors: false };

    public toolbarSettings: ToolbarSettingsModel = { items: ['FontColor', 'BackgroundColor'] };
}
