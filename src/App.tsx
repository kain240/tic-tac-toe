import React, {useState} from 'react';
import './App.css';
import Block from './components/Block';

function App() {
    const [state, setState] = useState(Array(9).fill(null))
    const [turn, setTurn] = useState("X");

    const handleBlockClick=(index: number)=>{
       const stateCopy= Array.from(state);
       if(stateCopy[index]!==null) return;
       stateCopy[index]= turn;

       const checkWin=(state: any[])=>{
           const win=[
               [0,1,2],
               [3,4,5],
               [6,7,8],
               [0,3,6],
               [1,4,7],
               [2,5,8],
               [0,4,8],
               [2,4,6],
           ];
           for(let i=0; i<win.length; i++){
               const [a,b,c]= win[i];
               if(state[a]!==null && state[a]===state[b] && state[b]===state[c] && state[a]===state[c]){
                   return true;
               }
           }
           let c=0;
           for(let i=0; i<9; i++){
               if(state[i]!==null){c++;}
           }
           if(c===9) {
               alert('draw')
               window.location.reload();
           }
           return false;
       }

       const win= checkWin(stateCopy);
       if(win){
           alert(`${turn} won the game`);
           window.location.reload();
       }
       setTurn(turn==='X'? 'O': 'X')
        setState(stateCopy)
    };

  return (
      <div className="board">
        <div className="row">
          <Block onClick={()=> handleBlockClick(0)} value={state[0]}></Block>
          <Block onClick={()=> handleBlockClick(1)} value={state[1]}></Block>
          <Block onClick={()=> handleBlockClick(2)} value={state[2]}></Block>
        </div>
        <div className="row">
          <Block onClick={()=> handleBlockClick(3)} value={state[3]}></Block>
          <Block onClick={()=> handleBlockClick(4)} value={state[4]}></Block>
          <Block onClick={()=> handleBlockClick(5)} value={state[5]}></Block>
        </div>
        <div className="row">
            <Block onClick={()=> handleBlockClick(6)} value={state[6]}></Block>
            <Block onClick={()=> handleBlockClick(7)} value={state[7]}></Block>
            <Block onClick={()=> handleBlockClick(8)} value={state[8]}></Block>
        </div>
      </div>
  );
}

export default App;
