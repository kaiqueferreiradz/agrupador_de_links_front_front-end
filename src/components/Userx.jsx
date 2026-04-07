function Userx(props){
    //console.log(props);

    return(
        <div>
            <div  className=" p-6 bg-slate-200 shadow flex gap-2">
                <div>
                    <div style={{ backgroundImage: `url(${props.userx?.foto})` }} className={`w-[95px] h-[95px] bg-slate-400 text-white p-2 bg-cover bg-center`}></div> 
                </div>
                <div className="w-full h-full space-y-4" >
                    <div className="bg-slate-400 text-white p-2" >{props.userx?.nome}</div> 
                    <div className="bg-slate-400 text-white p-2" >{"@" + props.userx?.nick}</div> 
                </div>

            </div>
        </div>
    )
}

export default Userx;