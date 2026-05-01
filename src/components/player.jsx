import { useState } from "react";

export default function Player ({initialName, symbol, isActive, onNameChange }){
    const [playerName, setPlayerName] = useState(initialName);
    const [isEditing, setIsEditing] = useState(false);

    function handleClick () {
    setIsEditing((editing) => !editing);

     if (isEditing) {
     onNameChange(symbol, playerName);
     }
    }
    
    function handleChange (event) {
       setPlayerName(event.target.value);
    }

    let editablePlayerName = playerName;
    if (isEditing){
      editablePlayerName = (
      <input type="text" required value={playerName} onChange={handleChange} />
      )
    }

    return (
        <li className={isActive ? "active" : "undefined"}>
          <span className="player">
          <span className="player-name">{editablePlayerName}</span>
          <span className="player-symbol">{symbol}</span>
          </span>
        <button onClick={handleClick}>{isEditing ? "Save" : "Edit"}</button>
        </li>
    );
}