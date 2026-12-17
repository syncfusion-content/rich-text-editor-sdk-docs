import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { useRef, useEffect, useState } from 'react';
import { HeadlessEditor, basicExtensions, inlineStylesExportExtension } from '@syncfusion/ej2-headless-editor';

function App() {
    const editorRef = useRef(null);
    const instanceRef = useRef(null);
    const [output, setOutput] = useState('');

    useEffect(() => {
        const editor = HeadlessEditor.create({
            extensions: [basicExtensions, inlineStylesExportExtension],
            content: '<h2>Inline Styles</h2><p>This content is exported with <strong>inline styles</strong>.</p>',
            contentFormat: 'html'
        });
        instanceRef.current = editor;
        if (editorRef.current) {
            editor.mount(editorRef.current);
        }
        return () => editor.destroy();
    }, []);

    const showError = (error) => {
        setOutput('Export failed: ' + (error instanceof Error ? error.message : String(error)));
    };

    /* Default styles: the bundled Tailwind 3 content styles are applied */
    const getDefault = () => {
        instanceRef.current.getHtmlWithInlineStyles().then(setOutput).catch(showError);
    };

    /* Custom inline CSS: applied after the bundled default styles */
    const getCustom = () => {
        instanceRef.current.getHtmlWithInlineStyles({
            inlineCss: 'h2 { color: green; }'
        }).then((html) => {
            setOutput(html === '' ? 'Nothing was exported.' : html);
        }).catch(showError);
    };

    /* Failure handling: a stylesheet URL that cannot be loaded rejects the promise */
    const getFailure = () => {
        instanceRef.current.getHtmlWithInlineStyles({
            stylesheets: ['https://example.invalid/missing.css']
        }).then(setOutput).catch(showError);
    };

    return (
        <div id="container">
            <div id="headless-editor" ref={editorRef}></div>
            <div className="actions">
                <h3>Export HTML with Inline Styles</h3>
                <div className="button-group">
                    <button id="get-default" onClick={getDefault}>Default Styles</button>
                    <button id="get-custom" onClick={getCustom}>Custom Styles</button>
                    <button id="get-failure" onClick={getFailure}>Unreachable Stylesheet</button>
                </div>
            </div>
            <h3>Output</h3>
            <pre id="output">{output}</pre>
        </div>
    );
}
export default App;
ReactDOM.render(<App />, document.getElementById('container'));
