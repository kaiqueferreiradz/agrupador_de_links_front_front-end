import Chx from "../components/Chx";
import Userx from "../components/Userx";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";



function Pagex()
{
    const [links, setLinks] = useState([]);
    const [userx, setUserx] = useState([]);

    const [searchParams] = useSearchParams();
    var name = searchParams.get("name"); 

        useEffect(() => {
        const fetchlink = async () => {
    
          var mylink = "";
        //.............USER.................................................
          try { 
            
          if(variavel != "" ){
            //variavel = "/n/" + variavel
          } 
          var variavel = name;
          const response = await fetch("http://192.168.1.9:8080/user/n/" + variavel , { method: "GET"});
          if (!response.ok) {
            throw new Error(`Erro na requisição: ${response.status}`);
          }
    
          const data = await response.json();
          console.log(data);
          setUserx(data);
          mylink = data.usercode;
          console.log(mylink);
    
          
        } catch (error) {
          console.error("Erro ao buscar dados:", error);
        }
        // ........... LINK..................................................
        try {     
         var variavel = mylink;
    
          if(variavel != ""){
            variavel = "/" + variavel
          } 
    
          const response = await fetch("http://192.168.1.9:8080/link" + variavel, { method: "GET"});
          if (!response.ok) {
            throw new Error(`Erro na requisição: ${response.status}`);
          }
    
          const data = await response.json();
          console.log(data);
          setLinks(data);
    
        } catch (error) {
          console.error("Erro ao buscar dados:", error);
        }
        //......................................................................
        };
          fetchlink();
      }, []);

    return (
        <div className="w-screen h-screen bg-slate-500 flex justify-center p-6 ">
            <div className="w-[500px] space-y-2" >
                <h1 className="text-3xl text-slate-100 font-bold text-center" >User Page</h1>
                <Userx userx={userx} />
                <Chx userx={userx} links={links}/>
            </div>
        </div>
    )
}
export default Pagex;