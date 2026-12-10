import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, ResizeStopEventArgs, basicExtension, resizeExtension, RichTextEditorUIModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            (resizeStop)='onResizeStop($event)'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, resizeExtension];

    public onResizeStop = (args: ResizeStopEventArgs) => {
        localStorage.setItem('editorHeight', String(args.height));
    };
}
