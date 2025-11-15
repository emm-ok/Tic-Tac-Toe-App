import React from 'react'

const Square = ({ value, onSquareClick }) => {
  return (
    <button type='button' className='square-button' onClick={onSquareClick}>{value}</button>
  )
}

export default Square