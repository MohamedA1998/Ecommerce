export default function FilterItems({ title, items }) {
    return (<>
        <div className="p-4 mb-5 bg-white border border-gray-200 dark:bg-gray-900 dark:border-gray-900">
            <h2 className="text-2xl font-bold dark:text-gray-400">{title}</h2>
            <div className="w-16 pb-2 mb-6 border-b border-rose-600 dark:border-gray-400"></div>
            <ul>
                {items.map(item => (
                    <li className="mb-4" key={item.id}>
                        <label className="flex items-center dark:text-gray-300">
                            <input type="checkbox" className="w-4 h-4 mr-2" value={item.id} />
                            <span className="text-lg dark:text-gray-400">{item.name}</span>
                        </label>
                    </li>
                ))}
            </ul>
        </div>
    </>);
}