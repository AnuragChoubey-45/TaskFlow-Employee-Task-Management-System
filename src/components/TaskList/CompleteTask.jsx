function CompleteTask({ data }) {
    return (
        <div>
            <div className="shrink-0 h-full w-72 p-5 bg-green-400 rounded-xl">
                <div className="flex justify-between items-center">
                    <h3 className="bg-green-600 px-3 text-sm py-1 rounded text-white font-semibold">{data.category}</h3>
                    <h4 className="text-base font-semibold">{data.date}</h4>
                </div>
                <h2 className="mt-5 text-2xl font-semibold text-gray-900">{data.title}</h2>
                <p className="text-sm mt-4 text-gray-800">{data.description}</p>
                <div className="mt-4">
                    <div className="text-white font-semibold flex items-center justify-center bg-green-600 px-3 py-2 rounded">
                        ✓ Completed
                    </div>
                </div>
            </div>
        </div>
    );
}
export default CompleteTask;