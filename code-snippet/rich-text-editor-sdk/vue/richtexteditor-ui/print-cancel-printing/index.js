import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, printExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            ref="editor"
            :extensions="extensions"
            @beforeCommandExecute="onBeforeCommandExecute">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, printExtension]
        };
    },
    methods: {
        onBeforeCommandExecute(args) {
            if (args.command === 'print' && this.$refs.editor.ej2Instances.getText().trim() === '') {
                args.cancel = true;
            }
        }
    }
});
