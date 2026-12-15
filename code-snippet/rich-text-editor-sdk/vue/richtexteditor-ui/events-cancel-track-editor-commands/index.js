import Vue from 'vue';
import { RichTextEditorUIPlugin } from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            @beforeCommandExecute="onBeforeCommandExecute"
            @commandExecuted="onCommandExecuted">
        </ejs-richtexteditor-ui>`,
    methods: {
        onBeforeCommandExecute(args) {
            if (args.command === 'bold' && args.source === 'keyboard') {
                args.cancel = true;
            }
        },
        onCommandExecuted(args) {
            console.log(`${args.command}: ${args.status}`);
        }
    }
});
