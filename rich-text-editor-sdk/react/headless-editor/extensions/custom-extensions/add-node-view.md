---
layout: post
title: Add Node View to Existing Node in React Headless Editor | Syncfusion
description: Learn how to layer a product UI on top of a built-in React Headless Editor node using the addNodeView extension option.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Add a Node View to an Existing Node in React Headless Editor

Built-in extensions expose an `addNodeView` option so the consuming product can layer its own UI on top of the extension's underlying node structure. The extension keeps ownership of the schema and the data; the product contributes the user-facing wrapper.

## What you write

```js
const options = {
    addNodeView() {
        return { /* node name: NodeViewFactory */ };
    }
};
```

The option returns an object that maps each node name to a `NodeViewFactory`.

## When to use `addNodeView` instead of `nodeViews`

| Use `addNodeView` when | Use `nodeViews` when |
|------------------------|----------------------|
| You are extending an existing built-in extension. | You are defining a new node from scratch. |
| The extension already provides a schema. | You contribute both schema and render. |
| You want the extension to keep ownership of structure. | The node is fully yours. |

## Example: layering a custom UI on a built-in node

A product can mount its own DOM around a built-in node by passing a factory through `addNodeView`. The factory receives the node and returns the DOM the editor should display.

```jsx
import { useEffect, useRef } from 'react';
import { HeadlessEditor } from '@syncfusion/ej2-headless-editor';

function App() {
    const editorRef = useRef(null);

    useEffect(() => {
        const editor = HeadlessEditor.create({
            enableTabKey: true,
            imageExtension: {
                addNodeView: () => ({
                    image: ({ node }) => ({
                        dom: document.createElement('div') // Define your custom UI here
                    })
                })
            }
        });
        if (editorRef.current) {
            editor.mount(editorRef.current);
        }
        return () => editor.destroy();
    }, []);

    return <div ref={editorRef} />;
}
```
