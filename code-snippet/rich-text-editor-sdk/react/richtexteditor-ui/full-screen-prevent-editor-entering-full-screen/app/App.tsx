import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, fullScreenExtension, BeforeCommandExecuteEventArgs
} from '@syncfusion/ej2-react-richtexteditor-ui';

const beforeCommandExecute = (args: BeforeCommandExecuteEventArgs) => {
    if (args.command === 'enterFullScreen' && window.innerWidth < 600) {
        args.cancel = true;
    }
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, fullScreenExtension]}
            beforeCommandExecute={beforeCommandExecute}
        />
    );
}

export default App;
