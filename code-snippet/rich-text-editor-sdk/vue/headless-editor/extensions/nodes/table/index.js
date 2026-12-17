import Vue from 'vue';
import {
    HeadlessEditor,
    basicExtensions,
    tableExtension,
    indentOutdentExtension
} from '@syncfusion/ej2-headless-editor';

new Vue({
    el: '#app',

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

        this.editor.mount(this.$el.querySelector('#headless-editor'));
        this.insertTable(15);

        document.getElementById('loader').style.display = 'none';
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
    },

    beforeDestroy: function () {
        if (this.editor && typeof this.editor.destroy === 'function') {
            this.editor.destroy();
        }
    }
});
