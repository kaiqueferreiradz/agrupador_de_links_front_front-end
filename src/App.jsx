import { useEffect, useState } from "react";
import Links from "./components/Links";
import Userx from "./components/Userx";
import { useParams } from 'react-router-dom';

function App(){

  const [links, setLinks] = useState([]);
  const [userx, setUserx] = useState([]);

  useEffect(() => {
    const fetchlink = async () => {

      var mylink = "";
    //.............USER.................................................
      try {     
      const path = window.location.pathname; 
      var variavel = path.split('/')[1]; 

      if(variavel != "" && variavel != "create"){
        variavel = "/n/" + variavel
      } 

      if(variavel == "new"){
        variavel = "/n/" + variavel
      } 

      const response = await fetch("http://192.168.1.9:8080/user" + variavel, { method: "GET"});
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

  return(
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6 ">
      <div className="w-[500px] space-y-4" >
        <h1 className="text-3xl text-slate-100 font-bold text-center" >Meus Links</h1>
        <Userx userx={userx} />
        <Links links={links} />
      </div>
    </div>
  )
}

export default App;