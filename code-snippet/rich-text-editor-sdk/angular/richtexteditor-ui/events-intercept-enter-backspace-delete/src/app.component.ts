import { Component } from '@angular/core';
import { RichTextEditorUIModule, BeforeKeyActionEventArgs } from '@syncfusion/ej2-angular-richtexteditor-ui';

function submitMessage(): void { /* send the content */ }

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            (beforeKeyAction)='onBeforeKeyAction($event)'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public onBeforeKeyAction = (args: BeforeKeyActionEventArgs) => {
        if (args.key === 'Enter' && args.originalEvent.ctrlKey) {
            args.cancel = true;
            submitMessage();
        }
    };
}
