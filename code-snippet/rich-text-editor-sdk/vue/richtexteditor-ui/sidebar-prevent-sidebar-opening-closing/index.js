import Vue from 'vue';
import {
    RichTextEditorUIPlugin, commentsExtension, standardExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            @beforeSidebarOpen="onBeforeSidebarOpen">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [standardExtension, commentsExtension]
        };
    },
    methods: {
        onBeforeSidebarOpen(args) {
            console.log(`Opening ${args.panelId} in ${args.mode} layout`);
        }
    }
});
