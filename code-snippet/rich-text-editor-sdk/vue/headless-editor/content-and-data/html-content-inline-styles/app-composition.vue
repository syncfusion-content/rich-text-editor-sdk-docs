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

    setup() {
        const editorContainer = ref(null);
        const output = ref('');
        let editor = null;

        const exportHtml = async function (exportFn) {
            try {
                output.value = await exportFn();
            } catch (error) {
                output.value = 'Export failed: ' + (error instanceof Error ? error.message : String(error));
            }
        };

        const exportDefault = async function () {
            await exportHtml(() => editor.getHtmlWithInlineStyles());
        };

        const exportCustom = async function () {
            await exportHtml(async () => {
                const html = await editor.getHtmlWithInlineStyles({
                    inlineCss: 'h2 { color: green; }'
                });
                return html === '' ? 'Nothing was exported.' : html;
            });
        };

        const exportWithUnreachableStylesheet = async function () {
            await exportHtml(() =>
                editor.getHtmlWithInlineStyles({ stylesheets: ['https://example.invalid/missing.css'] })
            );
        };

        onMounted(function () {
            editor = HeadlessEditor.create({
                extensions: [basicExtensions, inlineStylesExportExtension],
                content: '<h2>Inline Styles</h2><p>This content is exported with <strong>inline styles</strong>.</p>',
                contentFormat: 'html'
            });

            editor.mount(editorContainer.value);
        });

        onBeforeUnmount(function () {
            editor.destroy();
        });

        return {
            editorContainer,
            output,
            exportDefault,
            exportCustom,
            exportWithUnreachableStylesheet
        };
    }
};
</script>
