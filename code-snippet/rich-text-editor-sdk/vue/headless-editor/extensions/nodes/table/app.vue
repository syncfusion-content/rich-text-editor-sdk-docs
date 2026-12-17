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
    data: function () {
        return {
            output: 'Hover over the table to see the grippers and quick insert controls.',
            freezeMode: 'pushOff'
        };
    },
    mounted: function () {
        this.editor = HeadlessEditor.create({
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
                        this.output = `Gripper select: ${args.gripper} (${args.selected ? 'selected' : 'cleared'})`;
                    }
                })
            ],
            content: '<h2>Table</h2><p></p>'
        });
        this.editor.mount(this.$refs.editorContainer);
        this.insertTable(15);
    },
    beforeDestroy: function () {
        this.editor.destroy();
    },
    methods: {
        insertTable: function (rows) {
            this.editor.commands.insertTable({ rows, columns: 3 });
        },
        toggleHeaderRow: function () {
            this.editor.commands.toggleHeaderRow({ target: 'first' });
        },
        toggleRowNumbers: function () {
            this.editor.commands.toggleRowNumbers();
        },
        toggleFreezeRows: function () {
            this.freezeMode = this.freezeMode === 'pushOff' ? 'none' : 'pushOff';
            this.editor.commands.setFreezeRowMode({ freezeMode: this.freezeMode });
            this.output = `Freeze rows: ${this.freezeMode}`;
        }
    }
};
</script>
