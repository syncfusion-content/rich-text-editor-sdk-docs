import * as React from 'react';
import { RichTextEditorUIComponent } from '@syncfusion/ej2-react-richtexteditor-ui';

function App() {
    return (
        <form id="articleForm" action="/save" method="post">
            <RichTextEditorUIComponent
                htmlAttributes={{ name: 'article' }}
                enableFormSupport={true}
                valueFormat="html"
                value="<p>Draft article</p>"
            />
            <button type="submit">Submit</button>
            <button type="reset">Reset</button>
        </form>
    );
}

export default App;
