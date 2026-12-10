import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, commentsExtension, standardExtension, RichTextEditorUIModel,
    CommentSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

const currentUser = { id: 'u1', name: 'Alex Morgan' };

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [commentSettings]='commentSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [standardExtension, commentsExtension];

    public commentSettings: CommentSettingsModel = {
        user: currentUser,
        canPerform: (action, actor) => action === 'create' || actor.id === currentUser.id
    };
}
