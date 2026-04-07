import { useState } from "react";
//import Inputx from "./Inputx";

function New({onAdd})
{
    const [nome, setNome] = useState("");
    const [nick, setNick] = useState("");
    const [email, setEmail] = useState("");
    const [foto, setFoto] = useState("");
    const [senha, setSenha] = useState("");

    return (
        <div className="space-y-4 p-6 bg-slate-200 shadow flex flex-col" >
            <input className="px-4 py-2 " onChange={ e => setNome(e.target.value)} value={nome}  type="text" placeholder="Nome" />
            <input className="px-4 py-2 " onChange={ e => setNick(e.target.value)} value={nick}  type="text"  placeholder="Nickname" />
            <input className="px-4 py-2 "  onChange={ e => setEmail(e.target.value)} value={email}  type="text"  placeholder="E-mail"/>
            <input className="px-4 py-2 "  onChange={ e => setFoto(e.target.value)} value={foto}  type="text"  placeholder="Foto"/>
            <input className="px-4 py-2 "  onChange={ e => setSenha(e.target.value)} value={senha}  type="text"  placeholder="Senha"/>
            <button onClick={() => {

                // ------ POST ------------

                const test = {
                    "nome": nome,
                    "email": email,
                    "foto": "",
                    "usercode": "111",
                    "nick": nick,
                    "senha": "111"
	            }

                const handleSubmit = async () => {
                //e.preventDefault();

                    try {
                        const response = await fetch('http://192.168.1.9:8080/user', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(test), // Converte o objeto para JSON
                        });

                        if (response.ok) {
                        const dados = await response.json();
                        console.log('Sucesso:', dados);
                        alert('Usuário cadastrado!');
                        } else {
                        console.error('Erro na requisição');
                        }
                    } catch (error) {
                        console.error('Erro de rede:', error);
                    }

                    setNome("");
                    setNick("");
                    setEmail("");
                    setFoto("");
                    setSenha("");
                };

                handleSubmit();


                //....................................
                
            }} className="bg-slate-500 text-white px-4 py-2 " >Criar</button>
        </div>
    )
}
export default New;