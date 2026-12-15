import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, mentionExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

const members = [
    { id: 'u1', name: 'Selma Rose', email: 'selma@example.com' },
    { id: 'u2', name: 'Maria Garcia', email: 'maria@example.com' },
    { id: 'u3', name: 'Robert Chen', email: 'robert@example.com' }
];

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :mentionSettings="mentionSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, mentionExtension],
            mentionSettings: {
                dataSource: members,
                fields: { text: 'name', value: 'id' },
                mentionClick: (args) => {
                    console.log(`Show the profile card of ${args.label} (${args.id})`);
                }
            }
        };
    }
});
