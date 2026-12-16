<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { HeadlessEditor, basicExtensions, inlineStylesExportExtension } from '@syncfusion/ej2-headless-editor';

const editorRef = ref<HTMLDivElement | null>(null);
const output = ref('');
let editor!: HeadlessEditor;

onMounted(() => {
  if (!editorRef.value) {
    return;
  }

  editor = HeadlessEditor.create({
    extensions: [basicExtensions, inlineStylesExportExtension],
    content: '<h2>Inline Styles</h2><p>This content is exported with <strong>inline styles</strong>.</p>',
    contentFormat: 'html'
  });

  editor.mount(editorRef.value);
});

onBeforeUnmount(() => {
  editor.destroy();
});

async function exportHtml(exportFn: () => Promise<string>): Promise<void> {
  try {
    output.value = await exportFn();
  } catch (error) {
    output.value = 'Export failed: ' + (error instanceof Error ? error.message : String(error));
  }
}

async function exportDefault(): Promise<void> {
  await exportHtml(() => editor.getHtmlWithInlineStyles());
}

async function exportCustom(): Promise<void> {
  await exportHtml(async () => {
    const html: string = await editor.getHtmlWithInlineStyles({
      inlineCss: 'h2 { color: green; }'
    });
    return html === '' ? 'Nothing was exported.' : html;
  });
}

async function exportWithUnreachableStylesheet(): Promise<void> {
  await exportHtml(() =>
    editor.getHtmlWithInlineStyles({ stylesheets: ['https://example.invalid/missing.css'] })
  );
}
</script>

<template>
  <div id="container">
    <div ref="editorRef" id="headless-editor"></div>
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
