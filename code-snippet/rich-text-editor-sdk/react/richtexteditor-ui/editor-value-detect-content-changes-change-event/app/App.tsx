import * as React from 'react';
import { RichTextEditorUIComponent, ChangeEventArgs } from '@syncfusion/ej2-react-richtexteditor-ui';

const change = (args: ChangeEventArgs) => {
    console.log(args.action, args.value);
};

function App() {
    return (
        <RichTextEditorUIComponent valueFormat="html" saveInterval={2000} change={change} />
    );
}

export default App;
