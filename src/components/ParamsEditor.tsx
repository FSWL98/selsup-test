export interface ParamValue {
    paramId: number;
    value: string;
}

export interface Model {
    paramValues: ParamValue[];
}

export interface Param {
    id: number;
    name: string;
    type: 'string';
}

interface ParamEditorProps {
    params: Param[];
    model: Model;
}

interface ParamInputProps {
    param: Param;
    value: string;
    onChange: (paramId: number, value: string) => void;
}