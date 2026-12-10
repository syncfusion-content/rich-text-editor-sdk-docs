import Vue from 'vue';
import { RichTextEditorUIPlugin, standardExtension } from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            ref="editor"
            :extensions="extensions"
            :slashCommandSettings="slashCommandSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [standardExtension],
            slashCommandSettings: {
                items: ['Paragraph', 'Heading 1', 'BulletList',
                    { text: 'Signature', command: 'signature', iconCss: 'e-icons e-signature', type: 'Custom', description: 'Insert your signature' }
                ],
                itemSelect: (args) => {
                    if (args.itemData.command === 'signature') {
                        this.$refs.editor.ej2Instances.commands().insertContent().content('<p>Best regards,<br>Alex</p>').apply();
                    }
                }
            }
        };
    }
});
