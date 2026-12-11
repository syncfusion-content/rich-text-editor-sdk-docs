import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, fullScreenExtension, BeforeCommandExecuteEventArgs,
    RichTextEditorUIModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            (beforeCommandExecute)='onBeforeCommandExecute($event)'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, fullScreenExtension];

    public onBeforeCommandExecute = (args: BeforeCommandExecuteEventArgs) => {
        if (args.command === 'enterFullScreen' && window.innerWidth < 600) {
            args.cancel = true;
        }
    };
}
