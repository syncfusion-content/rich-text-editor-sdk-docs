import { Component } from '@angular/core';
import { RichTextEditorUIModule, ChangeEventArgs } from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            valueFormat='html'
            [saveInterval]='2000'
            (change)='onChange($event)'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public onChange = (args: ChangeEventArgs) => {
        console.log(args.action, args.value);
    };
}
