import { useState } from "react";
//import Inputx from "./Inputx";

function Logger({onAdd})
{
    const [nick, setNick] = useState("");
    const [senha, setSenha] = useState("");

    return (
        <div className="space-y-4 p-6 bg-slate-200 shadow flex flex-col" >
            <input className="px-4 py-2 " onChange={ e => setNick(e.target.value)} value={nick}  type="text"  placeholder="Login" />
            <input className="px-4 py-2 "  onChange={ e => setSenha(e.target.value)} value={senha}  type="text"  placeholder="Senha"/>
            <button onClick={() => {

                // ------ POST ------------

                //....................................
                
            }} className="bg-slate-500 text-white px-4 py-2 " >Entrar</button>
        </div>
    )
}
export default Logger;