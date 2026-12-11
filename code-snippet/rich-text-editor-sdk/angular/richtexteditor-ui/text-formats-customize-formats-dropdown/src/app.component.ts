import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, FormatModel, ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [format]='format'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public format: FormatModel = {
        width: '140px',
        items: [
            { id: 'Paragraph', text: 'Body text', command: 'paragraph' },
            { id: 'Heading 1', text: 'Title', command: 'heading1' },
            { id: 'Heading 2', text: 'Section', command: 'heading2' }
        ]
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['Formats'] };
}
