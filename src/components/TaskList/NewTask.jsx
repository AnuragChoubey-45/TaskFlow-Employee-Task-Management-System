function NewTask({ data }){
    return(
        <div>
            <div className="shrink-0 h-full w-72 p-5 bg-red-400 rounded-xl">
                <div className="flex justify-between items-center">
                    <h3 className="bg-red-600 px-3 text-sm py-1 rounded">{data.category}</h3>
                    <h4 className="text-base">{data.date}</h4>
                </div>
                <h2 className="mt-5 text-2xl font-semibold">{data.title}</h2>
                <p className="text-sm mt-4">{data.description}</p>
                <div className="mt-2">
                    <button className="bg-green-500 py-1 px-2">Mark as Complete</button>
                </div>
            </div>
            
        </div>
    )
}
export default NewTask