function Select(props){
    //console.log(props);

    return(
        <div>
            <div  className=" p-6 bg-slate-200 shadow flex gap-2">
                <div className="w-full h-full space-y-4" >
                    <div className="bg-slate-400 text-white p-2" ><button className="w-full" >Meus Dados</button></div> 
                </div>
                <div className="w-full h-full space-y-4" >
                    <div className="bg-slate-400 text-white p-2" >
                        <button className="w-full" >Meus Links</button>
                    </div> 
                </div>

            </div>
        </div>
    )
}

export default Select;