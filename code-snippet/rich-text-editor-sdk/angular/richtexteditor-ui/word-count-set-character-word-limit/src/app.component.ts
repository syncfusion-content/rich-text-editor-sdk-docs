import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, counterExtension, RichTextEditorUIModel, CounterSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [counterSettings]='counterSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, counterExtension];

    public counterSettings: CounterSettingsModel = {
        characters: { limit: 500, autoTrim: true },
        words: { limit: 100 }
    };
}
