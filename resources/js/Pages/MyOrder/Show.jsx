import { usePage } from "@inertiajs/react";

export default function Show({ order, itemsTotalAmount }) {
    const user = usePage().props.auth.user;

    return (<>
        <div className="w-full max-w-[85rem] py-10 px-4 sm:px-6 lg:px-8 mx-auto">
            <h1 className="text-4xl font-bold text-slate-500">Order Details</h1>

            {/* <!-- Grid --> */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-5">
                {/* <!-- Card --> */}
                <div className="flex flex-col bg-white border shadow-sm rounded-xl dark:bg-slate-900 dark:border-gray-800">
                    <div className="p-4 md:p-5 flex gap-x-4">
                        <div className="flex-shrink-0 flex justify-center items-center size-[46px] bg-gray-100 rounded-lg dark:bg-gray-800">
                            <svg className="flex-shrink-0 size-5 text-gray-600 dark:text-gray-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                        </div>

                        <div className="grow">
                            <div className="flex items-center gap-x-2">
                                <p className="text-xs uppercase tracking-wide text-gray-500">
                                    Customer
                                </p>
                            </div>
                            <div className="mt-1 flex items-center gap-x-2">
                                <div>{user.name}</div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* <!-- End Card --> */}

                {/* <!-- Card --> */}
                <div className="flex flex-col bg-white border shadow-sm rounded-xl dark:bg-slate-900 dark:border-gray-800">
                    <div className="p-4 md:p-5 flex gap-x-4">
                        <div className="flex-shrink-0 flex justify-center items-center size-[46px] bg-gray-100 rounded-lg dark:bg-gray-800">
                            <svg className="flex-shrink-0 size-5 text-gray-600 dark:text-gray-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 22h14" />
                                <path d="M5 2h14" />
                                <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" />
                                <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
                            </svg>
                        </div>

                        <div className="grow">
                            <div className="flex items-center gap-x-2">
                                <p className="text-xs uppercase tracking-wide text-gray-500">
                                    Order Date
                                </p>
                            </div>
                            <div className="mt-1 flex items-center gap-x-2">
                                <h3 className="text-xl font-medium text-gray-800 dark:text-gray-200">
                                    {new Date(order.created_at).toLocaleDateString('en-GB')}
                                </h3>
                            </div>
                        </div>
                    </div>
                </div>
                {/* <!-- End Card --> */}

                {/* <!-- Card --> */}
                <div className="flex flex-col bg-white border shadow-sm rounded-xl dark:bg-slate-900 dark:border-gray-800">
                    <div className="p-4 md:p-5 flex gap-x-4">
                        <div className="flex-shrink-0 flex justify-center items-center size-[46px] bg-gray-100 rounded-lg dark:bg-gray-800">
                            <svg className="flex-shrink-0 size-5 text-gray-600 dark:text-gray-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6" />
                                <path d="m12 12 4 10 1.7-4.3L22 16Z" />
                            </svg>
                        </div>

                        <div className="grow">
                            <div className="flex items-center gap-x-2">
                                <p className="text-xs uppercase tracking-wide text-gray-500">
                                    Order Status
                                </p>
                            </div>
                            <div className="mt-1 flex items-center gap-x-2">
                                <span className="bg-yellow-500 py-1 px-3 rounded text-white shadow">{order.status}</span>
                            </div>
                        </div>
                    </div>
                </div>
                {/* <!-- End Card --> */}

                {/* <!-- Card --> */}
                <div className="flex flex-col bg-white border shadow-sm rounded-xl dark:bg-slate-900 dark:border-gray-800">
                    <div className="p-4 md:p-5 flex gap-x-4">
                        <div className="flex-shrink-0 flex justify-center items-center size-[46px] bg-gray-100 rounded-lg dark:bg-gray-800">
                            <svg className="flex-shrink-0 size-5 text-gray-600 dark:text-gray-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12s2.545-5 7-5c4.454 0 7 5 7 5s-2.546 5-7 5c-4.455 0-7-5-7-5z" />
                                <path d="M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
                                <path d="M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2" />
                                <path d="M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2" />
                            </svg>
                        </div>

                        <div className="grow">
                            <div className="flex items-center gap-x-2">
                                <p className="text-xs uppercase tracking-wide text-gray-500">
                                    Payment Status
                                </p>
                            </div>
                            <div className="mt-1 flex items-center gap-x-2">
                                <span className="bg-green-500 py-1 px-3 rounded text-white shadow">{order.payment_status}</span>
                            </div>
                        </div>
                    </div>
                </div>
                {/* <!-- End Card --> */}
            </div>
            {/* <!-- End Grid --> */}

            <div className="flex flex-col md:flex-row gap-4 mt-4">
                <div className="md:w-3/4">
                    <div className="bg-white overflow-x-auto rounded-lg shadow-md p-6 mb-4">
                        <table className="w-full">
                            <thead>
                                <tr>
                                    <th className="text-left font-semibold">Product</th>
                                    <th className="text-left font-semibold">Price</th>
                                    <th className="text-left font-semibold">Quantity</th>
                                    <th className="text-left font-semibold">Total</th>
                                </tr>
                            </thead>
                            <tbody>

                                {/* <!--[if BLOCK]><![endif]--> */}
                                {order.items.map((item) => (<>
                                    <tr wire:key="53">
                                        <td className="py-4">
                                            <div className="flex items-center">
                                                <img className="h-16 w-16 mr-4" src={item.product.images[0]} alt="Product image" />
                                                <span className="font-semibold">{item.product.name}</span>
                                            </div>
                                        </td>
                                        <td className="py-4">$ {item.unit_amount.toLocaleString()}</td>
                                        <td className="py-4">
                                            <span className="text-center w-8">{item.quantity}</span>
                                        </td>
                                        <td className="py-4">$ {item.total_amount.toLocaleString()}</td>
                                    </tr>
                                </>))}
                                {/* <!--[if ENDBLOCK]><![endif]--> */}

                            </tbody>
                        </table>
                    </div>

                    {order.address && (
                        <div className="bg-white overflow-x-auto rounded-lg shadow-md p-6 mb-4">
                            <h1 className="font-3xl font-bold text-slate-500 mb-3">Shipping Address</h1>
                            <div className="flex justify-between items-center">
                                <div>
                                    <p>{order.address.street_address} - {order.address.city} - {order.address.state}</p>
                                </div>
                                <div>
                                    <p className="font-semibold">Phone:</p>
                                    <p>{order.address.phone}</p>
                                </div>
                            </div>
                        </div>
                    )}

                </div>
                <div className="md:w-1/4">
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h2 className="text-lg font-semibold mb-4">Summary</h2>
                        <div className="flex justify-between mb-2">
                            <span>Subtotal</span>
                            <span>$ {itemsTotalAmount.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between mb-2">
                            <span>Taxes</span>
                            <span>$ 0.00</span>
                        </div>
                        <div className="flex justify-between mb-2">
                            <span>Shipping</span>
                            <span>$ {order.shipping_amount.toLocaleString()}</span>
                        </div>
                        <hr className="my-2" />
                        <div className="flex justify-between mb-2">
                            <span className="font-semibold">Grand Total</span>
                            <span className="font-semibold">$ {order.grand_total.toLocaleString()}</span>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    </>);
}