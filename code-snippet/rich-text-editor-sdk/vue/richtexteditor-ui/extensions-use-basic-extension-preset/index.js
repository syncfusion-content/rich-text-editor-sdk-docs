import Vue from 'vue';
import { RichTextEditorUIPlugin, basicExtension } from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
          <div>
          <ejs-richtexteditor-ui id="editorA"></ejs-richtexteditor-ui>
        <br />
          <ejs-richtexteditor-ui id="editorB" :extensions="extensionsB"></ejs-richtexteditor-ui>
          </div>`,
    data() {
        return {
            extensionsB: [basicExtension]
        };
    }
});
