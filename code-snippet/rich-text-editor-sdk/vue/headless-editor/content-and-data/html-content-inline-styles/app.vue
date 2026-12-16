<template>
    <div id="container">
        <div ref="editorContainer" id="headless-editor"></div>
        <div class="actions">
            <h3>Export HTML with Inline Styles</h3>
            <div class="button-group">
                <button type="button" @click="exportDefault">Default Styles</button>
                <button type="button" @click="exportCustom">Custom Styles</button>
                <button type="button" @click="exportWithUnreachableStylesheet">Unreachable Stylesheet</button>
            </div>
        </div>
        <h3>Output</h3>
        <pre id="output">{{ output }}</pre>
    </div>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from 'vue';

import {
    HeadlessEditor,
    basicExtensions,
    inlineStylesExportExtension
} from '@syncfusion/ej2-headless-editor';

export default {
    name: 'AppInlineStyles',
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
        this.editor.mount(this.$refs.editorContainer);
    },
    beforeDestroy: function () {
        this.editor.destroy();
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
    }
};
</script>
