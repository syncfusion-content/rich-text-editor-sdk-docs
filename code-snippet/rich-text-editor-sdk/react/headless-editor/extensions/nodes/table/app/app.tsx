import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { useRef, useEffect, useState } from 'react';
import {
    HeadlessEditor,
    basicExtensions,
    tableExtension,
    indentOutdentExtension
} from '@syncfusion/ej2-headless-editor';

function App(): JSX.Element {
    const editorRef = useRef<HTMLDivElement | null>(null);
    const instanceRef = useRef<ReturnType<typeof HeadlessEditor.create> | null>(null);
    const freezeModeRef = useRef<'pushOff' | 'none'>('pushOff');
    const [output, setOutput] = useState<string>(
        'Hover over the table to see the grippers and quick insert controls.'
    );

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
                        setOutput(
                            `Gripper select: ${args.gripper} (${args.selected ? 'selected' : 'cleared'})`
                        );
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

        return () => {
            editor.destroy();
            instanceRef.current = null;
        };
    }, []);

    /* Change a single table. The buttons keep the cursor inside the table. */
    const keepSelection = (event: React.MouseEvent<HTMLButtonElement>): void => {
        event.preventDefault();
    };

    const insertTable = (): void => {
        instanceRef.current?.commands.insertTable({ rows: 5, columns: 3 });
    };

    const toggleHeaderRow = (): void => {
        instanceRef.current?.commands.toggleHeaderRow({ target: 'first' });
    };

    const toggleRowNumbers = (): void => {
        instanceRef.current?.commands.toggleRowNumbers();
    };

    const toggleFreeze = (): void => {
        const nextMode = freezeModeRef.current === 'pushOff' ? 'none' : 'pushOff';
        freezeModeRef.current = nextMode;
        instanceRef.current?.commands.setFreezeRowMode({ freezeMode: nextMode });
        setOutput(`Freeze rows: ${nextMode}`);
    };

    return (
        <div id="container">
            <div id="headless-editor" ref={editorRef}></div>
            <div className="actions">
                <h3>Table actions</h3>
                <div className="button-group">
                    <button id="insert-table" onMouseDown={keepSelection} onClick={insertTable}>Insert Table</button>
                    <button id="toggle-header-row" onMouseDown={keepSelection} onClick={toggleHeaderRow}>Toggle Header Row</button>
                    <button id="toggle-row-numbers" onMouseDown={keepSelection} onClick={toggleRowNumbers}>Toggle Row Numbers</button>
                    <button id="toggle-freeze" onMouseDown={keepSelection} onClick={toggleFreeze}>Toggle Freeze Rows</button>
                </div>
            </div>
            <h3>Output</h3>
            <pre id="output">{output}</pre>
        </div>
    );
}

export default App;

ReactDOM.render(<App />, document.getElementById('container'));
