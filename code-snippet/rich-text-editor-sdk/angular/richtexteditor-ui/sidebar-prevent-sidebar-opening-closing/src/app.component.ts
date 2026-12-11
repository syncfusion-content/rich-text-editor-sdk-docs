import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, commentsExtension, standardExtension, BeforeSidebarOpenEventArgs,
    RichTextEditorUIModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            (beforeSidebarOpen)='onBeforeSidebarOpen($event)'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [standardExtension, commentsExtension];

    public onBeforeSidebarOpen = (args: BeforeSidebarOpenEventArgs) => {
        console.log(`Opening ${args.panelId} in ${args.mode} layout`);
    };
}
