import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { useRef, useEffect, useState } from 'react';
import { HeadlessEditor, basicExtensions, tableExtension, indentOutdentExtension } from '@syncfusion/ej2-headless-editor';

function App() {
    const editorRef = useRef(null);
    const instanceRef = useRef(null);
    const freezeModeRef = useRef('pushOff');
    const [output, setOutput] = useState('Hover over the table to see the grippers and quick insert controls.');

    useEffect(() => {
        const editor = HeadlessEditor.create({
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
                        setOutput(`Gripper select: ${args.gripper} (${args.selected ? 'selected' : 'cleared'})`);
                    }
                })
            ],
            content: '<h2>Table</h2><p></p>'
        });
        instanceRef.current = editor;
        if (editorRef.current) {
            editor.mount(editorRef.current);
        }
        /* Create a table. withHeaderRow makes the first row a header row. */
        editor.commands.insertTable({ rows: 15, columns: 3 });
        return () => editor.destroy();
    }, []);

    /* Change a single table. The buttons keep the cursor inside the table. */
    const keepSelection = (event) => event.preventDefault();

    const insertTable = () => {
        instanceRef.current.commands.insertTable({ rows: 5, columns: 3 });
    };

    const toggleHeaderRow = () => {
        instanceRef.current.commands.toggleHeaderRow({ target: 'first' });
    };

    const toggleRowNumbers = () => {
        instanceRef.current.commands.toggleRowNumbers();
    };

    const toggleFreeze = () => {
        freezeModeRef.current = freezeModeRef.current === 'pushOff' ? 'none' : 'pushOff';
        instanceRef.current.commands.setFreezeRowMode({ freezeMode: freezeModeRef.current });
        setOutput(`Freeze rows: ${freezeModeRef.current}`);
    };

    return (
        <div id="container">
            <div id="headless-editor" ref={editorRef}></div>
            <div className="actions">
                <h3>Table actions</h3>
                <div className="button-group">
                    <button className="e-btn e-small" id="insert-table" onMouseDown={keepSelection} onClick={insertTable}>Insert Table</button>
                    <button className="e-btn e-small" id="toggle-header-row" onMouseDown={keepSelection} onClick={toggleHeaderRow}>Toggle Header Row</button>
                    <button className="e-btn e-small" id="toggle-row-numbers" onMouseDown={keepSelection} onClick={toggleRowNumbers}>Toggle Row Numbers</button>
                    <button className="e-btn e-small" id="toggle-freeze" onMouseDown={keepSelection} onClick={toggleFreeze}>Toggle Freeze Rows</button>
                </div>
            </div>
            <h3>Output</h3>
            <pre id="output">{output}</pre>
        </div>
    );
}
export default App;
ReactDOM.render(<App />, document.getElementById('container'));
