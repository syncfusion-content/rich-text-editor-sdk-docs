import Vue from 'vue';
import { RichTextEditorUIPlugin } from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui ref="editor" :toolbarSettings="toolbarSettings"></ejs-richtexteditor-ui>`,
    data() {
        return {
            toolbarSettings: {
                items: ['Bold', 'Italic', '|',
                    { actionId: 'insertSignature', tooltipText: 'Insert signature', prefixIcon: 'e-icons e-signature' }
                ],
                itemClicked: (args) => {
                    if (args.item && args.item.id && args.item.id.indexOf('insertSignature') > -1) {
                        this.$refs.editor.ej2Instances.commands().insertContent().content('<p>Best regards,<br>The Support Team</p>').apply();
                    }
                }
            }
        };
    }
});
