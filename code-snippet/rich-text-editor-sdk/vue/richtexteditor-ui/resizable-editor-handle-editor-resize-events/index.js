import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, resizeExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            @resizeStop="onResizeStop">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, resizeExtension]
        };
    },
    methods: {
        onResizeStop(args) {
            localStorage.setItem('editorHeight', String(args.height));
        }
    }
});
