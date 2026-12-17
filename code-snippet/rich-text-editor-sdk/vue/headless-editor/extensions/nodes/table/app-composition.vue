<template>
    <div id="container">
        <div ref="editorContainer" id="headless-editor"></div>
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

<script>
import { ref, onMounted, onBeforeUnmount } from 'vue';

import {
    HeadlessEditor,
    basicExtensions,
    tableExtension,
    indentOutdentExtension
} from '@syncfusion/ej2-headless-editor';

export default {
    name: 'AppTable',

    setup() {
        const editorContainer = ref(null);
        const output = ref('Hover over the table to see the grippers and quick insert controls.');
        let editor = null;
        let freezeMode = 'pushOff';

        const insertTable = function (rows) {
            editor.commands.insertTable({ rows, columns: 3 });
        };

        const toggleHeaderRow = function () {
            editor.commands.toggleHeaderRow({ target: 'first' });
        };

        const toggleRowNumbers = function () {
            editor.commands.toggleRowNumbers();
        };

        const toggleFreezeRows = function () {
            freezeMode = freezeMode === 'pushOff' ? 'none' : 'pushOff';
            editor.commands.setFreezeRowMode({ freezeMode });
            output.value = `Freeze rows: ${freezeMode}`;
        };

        onMounted(function () {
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

            editor.mount(editorContainer.value);
            insertTable(15);
        });

        onBeforeUnmount(function () {
            editor.destroy();
        });

        return {
            editorContainer,
            output,
            insertTable,
            toggleHeaderRow,
            toggleRowNumbers,
            toggleFreezeRows
        };
    }
};
</script>
