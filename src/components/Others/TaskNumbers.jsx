const TaskNumbers=({data})=>{
    const counts = data?.taskCount || {
        active: 0,
        newTask: 0,
        completed: 0
    };

    // ✅ added (safe fallback)

    return(
        <div className="flex screen mt-10 justify-between gap-5 screen">
            <div className="w-[45%] px-9 py-6 bg-red-400 rounded-xl">
                <h2 className="text-3xl font-semibold">{counts.newTask}</h2> {/* ✅ added */}
                <h3 className="text-xl font-medium">New Task</h3>
            </div>
            <div className="w-[45%] px-9 py-6 bg-blue-400 rounded-xl">
                <h2 className="text-3xl font-semibold">{counts.active}</h2> {/* ✅ added */}
                <h3 className="text-xl font-medium">Accepted Task</h3>
            </div>
            <div className="w-[45%] px-9 py-6 bg-green-400 rounded-xl">
                <h2 className="text-3xl font-semibold">{counts.completed}</h2> {/* ✅ added */}
                <h3 className="text-xl font-medium">Completed Task</h3>
            </div>
            <div className="w-[45%] px-9 py-6 bg-yellow-400 rounded-xl">
                <h2 className="text-3xl font-semibold">
                    {counts.active+counts.newTask}
                </h2> {/* ✅ added (optional total) */}
                <h3 className="text-xl font-medium">Total Task</h3>
            </div>
        </div>
    )
}

export default TaskNumbers