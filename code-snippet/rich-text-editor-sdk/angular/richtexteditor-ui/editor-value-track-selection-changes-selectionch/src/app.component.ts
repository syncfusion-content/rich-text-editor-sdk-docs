import { Component } from '@angular/core';
import { RichTextEditorUIModule, SelectionChangedEventArgs } from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            (selectionChanged)='onSelectionChanged($event)'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public onSelectionChanged = (args: SelectionChangedEventArgs) => {
        if (!args.empty) {
            console.log(`Selected: "${args.text}" (${args.from}-${args.to})`);
        }
    };
}
