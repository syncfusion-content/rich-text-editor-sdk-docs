<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import {
  HeadlessEditor,
  basicExtensions,
  tableExtension,
  indentOutdentExtension
} from '@syncfusion/ej2-headless-editor';

const editorRef = ref<HTMLDivElement | null>(null);
const output = ref('Hover over the table to see the grippers and quick insert controls.');
let editor!: HeadlessEditor;
let freezeMode: 'pushOff' | 'none' = 'pushOff';

onMounted(() => {
  if (!editorRef.value) {
    return;
  }

  editor = HeadlessEditor.create({
    extensions: [
      basicExtensions,
      indentOutdentExtension,
      tableExtension.configure({
        resize: true,
        enableGrippers: true,
        enableQuickInsert: true,
        withHeaderRow: true,
        freezeRowMode: 'pushOff',
        showRowNumbers: true,
        gripperSelect: (args) => {
          output.value = `Gripper select: ${args.gripper} (${args.selected ? 'selected' : 'cleared'})`;
        }
      })
    ],
    content: '<h2>Table</h2><p></p>'
  });

  editor.mount(editorRef.value);
  insertTable(15);
});

onBeforeUnmount(() => {
  editor.destroy();
});

function insertTable(rows: number): void {
  editor.commands.insertTable({ rows, columns: 3 });
}

function toggleHeaderRow(): void {
  editor.commands.toggleHeaderRow({ target: 'first' });
}

function toggleRowNumbers(): void {
  editor.commands.toggleRowNumbers();
}

function toggleFreezeRows(): void {
  freezeMode = freezeMode === 'pushOff' ? 'none' : 'pushOff';
  editor.commands.setFreezeRowMode({ freezeMode });
  output.value = `Freeze rows: ${freezeMode}`;
}
</script>

<template>
  <div id="container">
    <div ref="editorRef" id="headless-editor"></div>
    <div class="actions">
      <h3>Table actions</h3>
      <div class="button-group" @mousedown.prevent>
        <button type="button" @click="insertTable(5)">Insert Table</button>
        <button type="button" @click="toggleHeaderRow">Toggle Header Row</button>
        <button type="button" @click="toggleRowNumbers">Toggle Row Numbers</button>
        <button type="button" @click="toggleFreezeRows">Toggle Freeze Rows</button>
      </div>
    </div>
    <h3>Output</h3>
    <pre id="output">{{ output }}</pre>
  </div>
</template>
