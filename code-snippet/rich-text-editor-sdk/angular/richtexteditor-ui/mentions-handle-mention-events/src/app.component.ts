import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, mentionExtension, MentionClickEventArgs, RichTextEditorUIModel,
    MentionSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

const members: { [key: string]: Object }[] = [
    { id: 'u1', name: 'Selma Rose', email: 'selma@example.com' },
    { id: 'u2', name: 'Maria Garcia', email: 'maria@example.com' },
    { id: 'u3', name: 'Robert Chen', email: 'robert@example.com' }
];

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [mentionSettings]='mentionSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, mentionExtension];

    public mentionSettings: MentionSettingsModel = {
        dataSource: members,
        fields: { text: 'name', value: 'id' },
        mentionClick: (args: MentionClickEventArgs) => {
            console.log(`Show the profile card of ${args.label} (${args.id})`);
        }
    };
}
