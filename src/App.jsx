import { useState ,useCallback,useEffect,useRef} from 'react'
import './App.css'

function App() {
  const [len, setLen] = useState(8);
  const [num, setNum] = useState(false);
  const [char,setChar] = useState(false);
  const [pass,setPass] = useState('');

  const copy= useRef(null);

  const passgen = useCallback(()=>{
    let pass="";
    let str="QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm";

    if(num) str+="0123456789";
    if(char) str+="~!@#$%^&*()<>?";

    for( let i =1;i<=len;i++){
      let c= Math.floor((Math.random()*str.length+1));
      pass+=str.charAt(c); 
    }
    setPass(pass);    
  
  },[len,num,char,pass]);

  const copypass=useCallback(()=>{
    copy.current?.select();
    window.navigator.clipboard.writeText(pass);
  },[pass])

  useEffect(()=>{passgen()},[len,num,char]);

  return (
    <div className='pg' style={{color:'orange',borderRadius:'15px', marginTop:'30%' ,padding:'20px', margin:'20px' ,background:'#4a4a4aad' , width:'85%'}}>
      <h1 style={{textAlign:'center', color:'white'}}>Password Generator</h1>
      
      <input type='text' ref={copy}  className='pass' placeholder=' Password' value={pass} readOnly style={{fontSize:'16px'}} />
      <button onClick={copypass} style={{background:'blue', color:'white'}}>Copy</button> <br></br>
      
      <input type='range' onChange={(e)=>{setLen(e.target.value)}} id="c" className='range' min={8} max={40}/> Length( {len} )
      <input type='checkBox' onChange={()=>{setNum(!num)}} id="c"  className='nums' />Numbers
      <input type='checkBox' onChange={()=>{setChar(!char)}}id="c" className='chars' />Characters
    
    </div>
  )
}

export default App
