import Vue from 'vue';
import { RichTextEditorUIPlugin } from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <form id="articleForm" action="/save" method="post">
            <ejs-richtexteditor-ui :htmlAttributes="{ name: 'article' }"
                :enableFormSupport="true"
                valueFormat="html"
                :value="value">
            </ejs-richtexteditor-ui>
            <button type="submit">Submit</button>
            <button type="reset">Reset</button>
        </form>`,
    data() {
        return {
            value: '<p>Draft article</p>'
        };
    }
});
