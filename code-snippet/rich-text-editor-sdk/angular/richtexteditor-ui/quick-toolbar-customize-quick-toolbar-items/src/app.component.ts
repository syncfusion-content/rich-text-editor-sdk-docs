import { Component } from '@angular/core';
import { RichTextEditorUIModule, RichTextEditorUIModel } from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [quickToolbarSettings]='quickToolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public quickToolbarSettings: RichTextEditorUIModel['quickToolbarSettings'] = {
        image: ['AltText', 'Caption', '|', 'Replace', 'Remove'],
        table: ['Row', 'Column', '|', 'MergeCells', 'CellProperties', 'TableProperties', '|', 'Remove']
    };
}
