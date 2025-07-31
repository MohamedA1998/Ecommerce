import Paginate from "@/Components/Paginate";
import { Link } from "@inertiajs/react";

export default function Index({ categories, brands, products }) {
    return (<>
        <div className="w-full max-w-[85rem] py-10 px-4 sm:px-6 lg:px-8 mx-auto">
            <section className="py-10 bg-gray-50 font-poppins dark:bg-gray-800 rounded-lg">
                <div className="px-4 py-4 mx-auto max-w-7xl lg:py-6 md:px-6">
                    <div className="flex flex-wrap mb-24 -mx-3">
                        <div className="w-full pr-2 lg:w-1/4 lg:block">
                            <div className="p-4 mb-5 bg-white border border-gray-200 dark:border-gray-900 dark:bg-gray-900">
                                <h2 className="text-2xl font-bold dark:text-gray-400"> Categories</h2>
                                <div className="w-16 pb-2 mb-6 border-b border-rose-600 dark:border-gray-400"></div>
                                <ul>
                                    {categories.map(category => (
                                        <li className="mb-4" key={category.id}>
                                            <label className="flex items-center dark:text-gray-400 ">
                                                <input type="checkbox" name="category[]" className="w-4 h-4 mr-2" value={category.id} />
                                                <span className="text-lg">{category.name}</span>
                                            </label>
                                        </li>
                                    ))}
                                </ul>

                            </div>
                            <div className="p-4 mb-5 bg-white border border-gray-200 dark:bg-gray-900 dark:border-gray-900">
                                <h2 className="text-2xl font-bold dark:text-gray-400">Brand</h2>
                                <div className="w-16 pb-2 mb-6 border-b border-rose-600 dark:border-gray-400"></div>
                                <ul>
                                    {brands.map(brand => (
                                        <li className="mb-4" key={brand.id}>
                                            <label className="flex items-center dark:text-gray-300">
                                                <input type="checkbox" className="w-4 h-4 mr-2" value={brand.id} />
                                                <span className="text-lg dark:text-gray-400">{brand.name}</span>
                                            </label>
                                        </li>
                                    ))}


                                </ul>
                            </div>
                            <div className="p-4 mb-5 bg-white border border-gray-200 dark:bg-gray-900 dark:border-gray-900">
                                <h2 className="text-2xl font-bold dark:text-gray-400">Product Status</h2>
                                <div className="w-16 pb-2 mb-6 border-b border-rose-600 dark:border-gray-400"></div>
                                <ul>
                                    <li className="mb-4">
                                        <label htmlFor="" className="flex items-center dark:text-gray-300">
                                            <input type="checkbox" className="w-4 h-4 mr-2" />
                                            <span className="text-lg dark:text-gray-400">In Stock</span>
                                        </label>
                                    </li>
                                    <li className="mb-4">
                                        <label htmlFor="" className="flex items-center dark:text-gray-300">
                                            <input type="checkbox" className="w-4 h-4 mr-2" />
                                            <span className="text-lg dark:text-gray-400">On Sale</span>
                                        </label>
                                    </li>
                                </ul>
                            </div>

                            <div className="p-4 mb-5 bg-white border border-gray-200 dark:bg-gray-900 dark:border-gray-900">
                                <h2 className="text-2xl font-bold dark:text-gray-400">Price</h2>
                                <div className="w-16 pb-2 mb-6 border-b border-rose-600 dark:border-gray-400"></div>
                                <div>
                                    <input type="range" className="w-full h-1 mb-4 bg-blue-100 rounded appearance-none cursor-pointer" max="500000" defaultValue="100000" step="100000" />
                                    <div className="flex justify-between ">
                                        <span className="inline-block text-lg font-bold text-blue-400 ">&#8377; 1000</span>
                                        <span className="inline-block text-lg font-bold text-blue-400 ">&#8377; 500000</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="w-full px-3 lg:w-3/4">
                            <div className="px-3 mb-4">
                                <div className="items-center justify-between hidden px-3 py-2 bg-gray-100 md:flex dark:bg-gray-900 ">
                                    <div className="flex items-center justify-between">
                                        <select name="order-by" id="" className="block w-40 text-base bg-gray-100 cursor-pointer dark:text-gray-400 dark:bg-gray-900">
                                            <option value="id">Sort by latest</option>
                                            <option value="price">Sort by Price</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-wrap items-center ">
                                {products.data.map(product => (
                                    <div className="w-full px-3 mb-6 sm:w-1/2 md:w-1/3" key={product.id}>
                                        <div className="border border-gray-300 dark:border-gray-700">
                                            <div className="relative bg-gray-200">
                                                <Link href={route('products.show', product)} className="">
                                                    <img src={product.images[0]} alt="" className="object-cover w-full h-56 mx-auto " />
                                                </Link>
                                            </div>
                                            <div className="p-3 ">
                                                <div className="flex items-center justify-between gap-2 mb-2">
                                                    <h3 className="text-xl font-medium dark:text-gray-400">{product.name}</h3>
                                                </div>
                                                <p className="text-lg ">
                                                    <span className="text-green-600 dark:text-green-600">${product.price}</span>
                                                </p>
                                            </div>
                                            <div className="flex justify-center p-4 border-t border-gray-300 dark:border-gray-700">
                                                <Link href={route('cart.store', product)} className="text-gray-500 flex items-center space-x-2 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-300">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="w-4 h-4 bi bi-cart3 " viewBox="0 0 16 16">
                                                        <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .49.598l-1 5a.5.5 0 0 1-.465.401l-9.397.472L4.415 11H13a.5.5 0 0 1 0 1H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5zM3.102 4l.84 4.479 9.144-.459L13.89 4H3.102zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"></path>
                                                    </svg><span>Add to Cart</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                            </div>

                            {/* <!-- pagination start --> */}
                            <div className="flex justify-end mt-6">
                                {products.links.length > 3 && <Paginate links={products.links} />}

                            </div>
                            {/* <!-- pagination end --> */}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </>);
}