import Vue from 'vue';
import {
    HeadlessEditor,
    basicExtensions,
    inlineStylesExportExtension
} from '@syncfusion/ej2-headless-editor';

new Vue({
    el: '#app',

    data: function () {
        return {
            output: ''
        };
    },

    mounted: function () {
        this.editor = HeadlessEditor.create({
            extensions: [basicExtensions, inlineStylesExportExtension],
            content: '<h2>Inline Styles</h2><p>This content is exported with <strong>inline styles</strong>.</p>',
            contentFormat: 'html'
        });

        this.editor.mount(this.$el.querySelector('#headless-editor'));

        document.getElementById('loader').style.display = 'none';
    },

    methods: {
        exportHtml: async function (exportFn) {
            try {
                this.output = await exportFn();
            } catch (error) {
                this.output = 'Export failed: ' + (error instanceof Error ? error.message : String(error));
            }
        },

        exportDefault: async function () {
            await this.exportHtml(() => this.editor.getHtmlWithInlineStyles());
        },

        exportCustom: async function () {
            await this.exportHtml(async () => {
                const html = await this.editor.getHtmlWithInlineStyles({
                    inlineCss: 'h2 { color: green; }'
                });
                return html === '' ? 'Nothing was exported.' : html;
            });
        },

        exportWithUnreachableStylesheet: async function () {
            await this.exportHtml(() =>
                this.editor.getHtmlWithInlineStyles({ stylesheets: ['https://example.invalid/missing.css'] })
            );
        }
    },

    beforeDestroy: function () {
        if (this.editor && typeof this.editor.destroy === 'function') {
            this.editor.destroy();
        }
    }
});
