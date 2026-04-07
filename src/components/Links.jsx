function Links(props){
    //console.log(props);

    return(
        <div>
            <ul  className="space-y-4 p-6 bg-slate-200 shadow">{
            props.links.map((e) => (
           <div className="bg-slate-400 text-white p-2" ><a href={e.linx}><li key={e.id}  >{e.titulo}</li></a> </div> 
            ))
            }</ul>
        </div>
    )
}

export default Links;