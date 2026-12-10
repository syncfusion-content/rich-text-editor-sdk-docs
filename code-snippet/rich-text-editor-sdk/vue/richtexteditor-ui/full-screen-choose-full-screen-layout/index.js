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
            fullScreenMode="document"
            :toolbarSettings="toolbarSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, fullScreenExtension],
            toolbarSettings: { items: ['Bold', 'Italic', '|', 'FullScreen'] }
        };
    }
});
