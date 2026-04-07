import UserDados from "./UserDados";
import UserLinks from "./UserLinks";

//import { useSearchParams } from "react-router-dom";
import { useState } from "react";



function Chx(props){


    //console.log(props);
    const [visivel, setVisivel] = useState(true);
    //const [searchParams] = useSearchParams();
    //const name = searchParams.get("name");

    return(
        <div className="space-y-2">
            <div  className=" p-2 bg-slate-200 shadow flex gap-2">
                <div className="w-full h-full space-y-2" >
                    <button onClick={() => {setVisivel(false) }} className="bg-slate-500 text-white px-4 py-2 w-full" >Dados</button>
                </div>
                <div className="w-full h-full space-y-2" >
                    <button onClick={() => { setVisivel(true) }} className="bg-slate-500 text-white px-4 py-2 w-full" >Links</button>
                </div>
            </div>
            <div style={{ display: !visivel ? 'block' : 'none' }}>
                < UserDados userx={props.userx} />
            </div>
            <div style={{ display: visivel ? 'block' : 'none' }}>
                <UserLinks links={props.links} />
            </div>
        </div>
    )
}

export default Chx;