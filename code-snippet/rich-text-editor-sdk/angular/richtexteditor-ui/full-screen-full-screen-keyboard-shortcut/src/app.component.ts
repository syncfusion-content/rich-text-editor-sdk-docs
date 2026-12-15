import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, fullScreenExtension, RichTextEditorUIModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [keyBindings]='keyBindings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, fullScreenExtension];

    public keyBindings: RichTextEditorUIModel['keyBindings'] = { 'full-screen': 'ctrl+shift+g' };
}
