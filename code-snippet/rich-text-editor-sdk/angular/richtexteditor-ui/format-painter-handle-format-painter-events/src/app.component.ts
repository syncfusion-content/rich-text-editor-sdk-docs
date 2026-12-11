import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, standardExtension, FormatPainterStateChangeEventArgs, RichTextEditorUIModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            (formatPainterStateChange)='onFormatPainterStateChange($event)'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [standardExtension];

    public onFormatPainterStateChange = (args: FormatPainterStateChangeEventArgs) => {
        console.log(`Format painter: ${args.previousMode} -> ${args.mode}`);
    };
}
