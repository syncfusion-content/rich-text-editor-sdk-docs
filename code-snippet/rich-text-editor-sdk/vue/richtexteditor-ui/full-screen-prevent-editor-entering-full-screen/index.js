import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, fullScreenExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            @beforeCommandExecute="onBeforeCommandExecute">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, fullScreenExtension]
        };
    },
    methods: {
        onBeforeCommandExecute(args) {
            if (args.command === 'enterFullScreen' && window.innerWidth < 600) {
                args.cancel = true;
            }
        }
    }
});
