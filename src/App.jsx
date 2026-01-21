import { useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { addTask, deleteTask, updateStatus } from './utils/actions'

function App() {

    const tasks = useSelector((state) => state?.tasks ?? [])
    const dispatch = useDispatch()
    const titleRef = useRef()
    const descRef = useRef()

    const handleAddTask = (e) => {
        e.preventDefault()
        const newTask = {
            id: tasks.length == 0 ? 0 : tasks[tasks.length - 1].id + 1,
            title: titleRef.current.value,
            description: descRef.current.value,
            createdAt: (new Date()).toLocaleDateString(),
            isDone: false
        }
        dispatch(addTask(newTask))
    }

    return (
        <div className='min-h-screen bg-gray-100 p-8'>
            <div className='max-w-2xl mx-auto'>
                <h1 className='text-3xl font-bold mb-6 text-gray-800'>Task Manager</h1>
                
                <form className='bg-white p-6 rounded-lg shadow-md mb-8'>
                    <input type="text" placeholder='title' ref={titleRef} className='w-full px-4 py-2 mb-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500' />
                    <input type="text" placeholder='description' ref={descRef} className='w-full px-4 py-2 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500' />
                    <input onClick={handleAddTask} type="submit" value='add task' className='w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 rounded-lg cursor-pointer transition' />
                </form>

                <div className='space-y-4'>
                    {tasks.map(t => (
                        <div key={t.id} className='bg-white p-6 rounded-lg shadow-md'>
                            <h2 className='text-xl font-bold text-gray-800 mb-2'>{t.title}</h2>
                            <p className='text-gray-600 mb-2'>{t.description}</p>
                            <p className='text-sm text-gray-500 mb-2'>{t.createdAt}</p>
                            <p className={`text-sm font-semibold mb-4 ${t.isDone ? 'text-green-600' : 'text-yellow-600'}`}>{t.isDone ? '✓ Done' : '⏳ Pending'}</p>
                            <div className='flex gap-2'>
                                <button onClick={()=> dispatch(updateStatus(t.id))} className='flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-2 rounded-lg transition'>Change Status</button>
                                <button onClick={()=> dispatch(deleteTask(t.id))} className='flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded-lg transition'>Delete</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default App
