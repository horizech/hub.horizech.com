import React from 'react';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
type WYSIWYGEditorComponentProps = {
    className?: string;
    onChange: (T: string) => void;
};
declare const WYSIWYGEditor: React.ForwardRefExoticComponent<WYSIWYGEditorComponentProps & React.RefAttributes<HTMLDivElement>>;
export default WYSIWYGEditor;
