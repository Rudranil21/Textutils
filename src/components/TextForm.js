import React, {useState} from 'react'


export default function TextForm(props) {
    const handleUpClick =() =>{
        console.log("button was clicked" + text);
        let newText=text.toUpperCase();
        setText(newText);
        props.showAlert("Converted to uppercase!", "success");
    }

    const handleLoClick =() =>{
        console.log("button was clicked" + text);
        let newText=text.toLowerCase();
        setText(newText);
        props.showAlert("Converted to lowercase!", "success");
    }

    const handleDltClick =() =>{
        let newText="";
        setText(newText)
        props.showAlert("Cleared all the texts!", "warning");
    }

    const handleOnChange =(event) =>{
        // console.log("button handleOnChange clicked");
        setText(event.target.value);
    }

    const handleCopy = () =>{
        var text = document.getElementById("MyBox");
        text.select();
        navigator.clipboard.writeText(text.value);
        props.showAlert("Text copied successfully!", "success");
    }

    const handleExtraSpaces =() =>{
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "))
        props.showAlert("Extra spaces removed succesfully!", "success");

    }

    const [text, setText] = useState('');
    // setText("New State entered");
  
    return (
        <>
        <div className="container" style={{color: props.mode==='dark'?'white':'black'}}>
        <h1>{props.heading}</h1>
        <div className="mb-3">

  {/* <label for="MyBox" className="form-label">Comment Box</label> */}

  <textarea className="form-control" value={text}  onChange={handleOnChange} style={{backgroundColor: props.mode==='light'?'white':'grey',color: props.mode==='dark'?'white':'black'}} id="MyBox" rows="8"></textarea>
</div>
   <button disabled={text.length===0} type="button" className="btn btn-primary mx-1 my-2" onClick={handleUpClick}>Convert to Uppercase</button>
   
   <button disabled={text.length===0} type="button" className="btn btn-primary mx-1 my-2" onClick={handleLoClick}>Convert to Lowercase</button>

   <button disabled={text.length===0} type="button" className="btn btn-danger mx-1 my-2" onClick={handleDltClick}>Clear all</button>

   <button disabled={text.length===0} type="button" className="btn btn-success mx-1 my-2" onClick={handleCopy}>Copy text</button>

   <button disabled={text.length===0} type="button" className="btn btn-info mx-1 my-2" onClick={handleExtraSpaces}>Remove extra spaces</button>

       </div>

       <div className="container my-3" style={{color: props.mode==='dark'?'white':'black'}}>
        <h2>Your text summary:</h2>
        <p>your tex have {text.split(/\s=/).filter(()=>{return Element.length!==0}).length} words and {text.length} charecters</p>
        <p>{0.008*text.split(" ").filter(()=>{return Element.length!==0}).length} Minutes need to read this.</p>
        <h3><u>Preview:</u></h3>
        <p>{text.length>0?text:"Nothing to preview for now. Enter something to preview!"}</p>
       </div>
        </>
  )
}
