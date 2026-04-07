function UserDados(props){
    //console.log(props);

    return(
        <div>
            
            <div className="space-y-4 p-6 bg-slate-200 shadow flex flex-col" >
            <h1>User dados</h1>
            <input disabled className="px-4 py-2 " value={props.userx?.nome}  type="text" placeholder="Nome" />
            <input disabled className="px-4 py-2 "  value={props.userx?.nick}  type="text"  placeholder="Nickname" />
            <input disabled className="px-4 py-2 "   value={props.userx?.email}  type="text"  placeholder="E-mail"/>
            <input disabled className="px-4 py-2 "   value={props.userx?.foto}  type="text"  placeholder="Foto"/>
            <input disabled className="px-4 py-2 "   value={props.userx?.senha}  type="text"  placeholder="Senha"/>
            </div>
            
        </div>
    )
}

export default UserDados;