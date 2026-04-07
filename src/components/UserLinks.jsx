function UserLinks(props){
    //console.log(props);

    return(
        <div>
            <div  className="p-6 bg-slate-200 shadow">
                <h1>User Links</h1>
                           <ul  className="space-y-4">{
            props.links.map((e) => (
           <div className="bg-slate-400 text-white p-2 w-full " ><li key={e.id} >
            <div className="space-y-2" >
                <input disabled className="px-4 py-2 w-full" value={e.titulo}  type="text" placeholder="Nome" />
                <input disabled className="px-4 py-2 w-full" value={e.linx}  type="text" placeholder="Nome" />
            </div>
           </li> </div> 
            ))
            }</ul>
            </div>
        </div>
    )
}

export default UserLinks;