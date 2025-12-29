import React, {useState} from 'react';
import './style.css'

interface BlockProp{
    value? :string|null;
    onClick?: ()=>void;
}

const Block: React.FC<BlockProp>= (props)=>{
    return (
        <div onClick={props.onClick} className="block">
            {props.value}
        </div>
    )
}

export default Block;