import '../App.css';
import React, {useState} from 'react'



export default function Textform(props) {
const [text, setText] = useState('');
const handleUpClick = () => {
    // console.log('UpperCase was clicked' + text);
    let newText = text.toUpperCase();
    setText(newText);
}
const handleloClick = () => {
    // console.log('UpperCase was clicked' + text);
    let newText = text.toLowerCase();
    setText(newText);
}
const handlecleartext = () => {
    let newText = '';
    setText(newText);
}
const handleOnChange = (event) => {
    // console.log('On Change');
    setText(event.target.value);
}

  return (
    <div className="container" style={{color: props.mode==='light'? 'black':'white'}}>
        <h1>{props.heading}</h1>
      <div className="mb-3">
  <textarea className="form-control my-3"  value={text} onChange={handleOnChange} id="exampleFormControlTextarea1" rows="3"></textarea>
  <button className="btn btn-outline-primary mx-2" onClick={handleUpClick}>UpperCase</button>
  <button className="btn btn-outline-primary mx-2" onClick={handleloClick}>LowerCase</button>
  <button className="btn btn-outline-primary mx-2" onClick={handlecleartext}>ClearText</button>
  
<div className="container my-4" style={{color: props.mode==='light'? 'black':'white'}}>
<h3>Your Text Summary</h3>
  <p>{text.split(" ").length} Words {text.length} Characters</p>


</div>
</div>
    </div>
  )
}
