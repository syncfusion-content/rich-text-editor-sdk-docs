import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, RichTextEditorUIModel, ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [listSettings]='listSettings'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public listSettings: RichTextEditorUIModel['listSettings'] = {
        numberFormatListItems: [
            { id: 'NumberDecimal', text: '1, 2, 3', command: 'setListStyle', listType: 'decimal' },
            { id: 'NumberUpperRoman', text: 'I, II, III', command: 'setListStyle', listType: 'upper-roman' }
        ],
        bulletFormatListItems: [
            { id: 'BulletDisc', text: 'Disc', command: 'setListStyle', listType: 'disc' },
            { id: 'BulletSquare', text: 'Square', command: 'setListStyle', listType: 'square' }
        ]
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['NumberFormatList', 'BulletFormatList'] };
}
