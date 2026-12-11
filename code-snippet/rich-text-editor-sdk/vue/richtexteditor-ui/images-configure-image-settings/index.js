import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, imageExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :imageSettings="imageSettings"
            :toolbarSettings="toolbarSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, imageExtension],
            imageSettings: {
                allowedTypes: ['.png', '.jpg'],
                maxFileSize: 5000000,
                saveFormat: 'Base64',
                display: 'break',
                dimension: { width: 600, height: 'auto', maxWidth: 800 }
            },
            toolbarSettings: { items: ['Image'] }
        };
    }
});
