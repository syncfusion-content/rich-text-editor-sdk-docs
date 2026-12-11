import { Component } from '@angular/core';
import { RichTextEditorUIModule, ToolbarSettingsModel } from '@syncfusion/ej2-angular-richtexteditor-ui';
import { L10n } from '@syncfusion/ej2-base';

L10n.load({
    'de-DE': {
        'richtexteditor-ui': {
            undo: 'Rückgängig',
            redo: 'Wiederholen',
            bold: 'Fett',
            italic: 'Kursiv',
            underline: 'Unterstrichen',
            strikethrough: 'Durchgestrichen'
        }
    }
});

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            locale='de-DE'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public toolbarSettings: ToolbarSettingsModel = { items: ['Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough'] };
}
