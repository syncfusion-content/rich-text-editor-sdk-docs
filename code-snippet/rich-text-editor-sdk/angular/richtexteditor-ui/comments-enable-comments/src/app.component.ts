import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, standardExtension, commentsExtension, RichTextEditorUIModel,
    CommentSettingsModel, ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [commentSettings]='commentSettings'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [standardExtension, commentsExtension];

    public commentSettings: CommentSettingsModel = {
        user: { id: 'u1', name: 'Alex Morgan' },
        documentId: 'article-42'
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['Bold', 'Italic', '|', 'AddComment', 'ViewComments'] };
}
