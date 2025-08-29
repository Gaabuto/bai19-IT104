import React, { useState } from 'react'

export default function RandomQuotes() {
    const quotes = [
    "Học, học nữa, học mãi.",
    "Thất bại là mẹ thành công.",
    "Không gì là không thể.",
    "Kiến tha lâu đầy tổ.",
    "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau."
  ];

    const [quote, setQuote] = useState(quotes[0]);

    const RandomQuotes = () => {
        setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
    }


  return (
    <div>
        <h1>Câu nói truyền cảm hứng hôm nay</h1>
      <p>"{quote}"</p>
      <button onClick={RandomQuotes}>Random Quotes</button>


    </div>
  )
}
