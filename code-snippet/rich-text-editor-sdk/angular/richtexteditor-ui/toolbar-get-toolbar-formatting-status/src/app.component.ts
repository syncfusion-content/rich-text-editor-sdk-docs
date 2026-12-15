import { Component } from '@angular/core';
import { RichTextEditorUIModule, ToolbarSettingsModel } from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui [toolbarSettings]='toolbarSettings'></ejs-richtexteditor-ui>`
})
export class AppComponent {
    public toolbarSettings: ToolbarSettingsModel = {
        updatedToolbarStatus: (args) => {
            console.log(args.activeMarks, args.blockFormats, args.styles);
        }
    };
}
