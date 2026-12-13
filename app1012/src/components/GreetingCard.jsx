import React from 'react'
import { useState } from 'react';

const GreetingCard = ({ name, onSelect }) => {

    const [likes, setLikes] = useState(0);

    function handleLike() {
        setLikes((prevLikes) => prevLikes = 1);
    }

  return (
    <div>
        <h2>Hi, {name}!</h2>
        <button type='button' onClick={() => onSelect(name)}>
            Chon {name}
        </button>
    </div>
  )
}

export default GreetingCard;
