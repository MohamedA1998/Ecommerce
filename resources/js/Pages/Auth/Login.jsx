import { Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (<>
        <div class="w-full max-w-[85rem] py-10 px-4 sm:px-6 lg:px-8 mx-auto">
            <div class="flex h-full items-center">
                <main class="w-full max-w-md mx-auto p-6">
                    <div class="bg-white border border-gray-200 rounded-xl shadow-sm dark:bg-gray-800 dark:border-gray-700">
                        <div class="p-4 sm:p-7">
                            <div class="text-center">
                                <h1 class="block text-2xl font-bold text-gray-800 dark:text-white">Sign in</h1>
                                <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">
                                    Don't have an account yet?
                                    <Link href={route('register')} class="text-blue-600 decoration-2 hover:underline font-medium dark:focus:outline-none dark:focus:ring-1 dark:focus:ring-gray-600" >
                                        Sign up here
                                    </Link>
                                </p>
                            </div>

                            <hr class="my-5 border-slate-300" />

                            {/* <!-- Form --> */}
                            <form>
                                <div class="grid gap-y-4">
                                    {/* <!-- Form Group --> */}
                                    <div>
                                        <label for="email" class="block text-sm mb-2 dark:text-white">Email address</label>
                                        <div class="relative">
                                            <input type="email" id="email" name="email" class="py-3 px-4 block w-full border border-gray-200 rounded-lg text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-slate-900 dark:border-gray-700 dark:text-gray-400 dark:focus:ring-gray-600" required aria-describedby="email-error" />
                                            <div class="hidden absolute inset-y-0 end-0 flex items-center pointer-events-none pe-3">
                                                <svg class="h-5 w-5 text-red-500" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                                                    <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM8 4a.905.905 0 0 0-.9.995l.35 3.507a.552.552 0 0 0 1.1 0l.35-3.507A.905.905 0 0 0 8 4zm.002 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
                                                </svg>
                                            </div>
                                        </div>
                                        <p class="hidden text-xs text-red-600 mt-2" id="email-error">Please include a valid email address so we can get back to you</p>
                                    </div>
                                    {/* <!-- End Form Group --> */}

                                    {/* <!-- Form Group --> */}
                                    <div>
                                        <div class="flex justify-between items-center">
                                            <label for="password" class="block text-sm mb-2 dark:text-white">Password</label>
                                            <Link href={route('password.request')} class="text-sm text-blue-600 decoration-2 hover:underline font-medium dark:focus:outline-none dark:focus:ring-1 dark:focus:ring-gray-600" >Forgot password?</Link>
                                        </div>
                                        <div class="relative">
                                            <input type="password" id="password" name="password" class="py-3 px-4 block w-full border border-gray-200 rounded-lg text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-slate-900 dark:border-gray-700 dark:text-gray-400 dark:focus:ring-gray-600" required aria-describedby="password-error" />
                                            <div class="hidden absolute inset-y-0 end-0 flex items-center pointer-events-none pe-3">
                                                <svg class="h-5 w-5 text-red-500" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                                                    <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM8 4a.905.905 0 0 0-.9.995l.35 3.507a.552.552 0 0 0 1.1 0l.35-3.507A.905.905 0 0 0 8 4zm.002 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
                                                </svg>
                                            </div>
                                        </div>
                                        <p class="hidden text-xs text-red-600 mt-2" id="password-error">8+ characters required</p>
                                    </div>
                                    {/* <!-- End Form Group --> */}
                                    <button type="submit" class="w-full py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-lg border border-transparent bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none dark:focus:outline-none dark:focus:ring-1 dark:focus:ring-gray-600">Sign in</button>
                                </div>
                            </form>
                            {/* <!-- End Form --> */}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    </>);

    // return (
    //     <GuestLayout>
    //         <Head title="Log in" />

    //         {status && (
    //             <div className="mb-4 text-sm font-medium text-green-600">
    //                 {status}
    //             </div>
    //         )}

    //         <form onSubmit={submit}>
    //             <div>
    //                 <InputLabel htmlFor="email" value="Email" />

    //                 <TextInput
    //                     id="email"
    //                     type="email"
    //                     name="email"
    //                     value={data.email}
    //                     className="mt-1 block w-full"
    //                     autoComplete="username"
    //                     isFocused={true}
    //                     onChange={(e) => setData('email', e.target.value)}
    //                 />

    //                 <InputError message={errors.email} className="mt-2" />
    //             </div>

    //             <div className="mt-4">
    //                 <InputLabel htmlFor="password" value="Password" />

    //                 <TextInput
    //                     id="password"
    //                     type="password"
    //                     name="password"
    //                     value={data.password}
    //                     className="mt-1 block w-full"
    //                     autoComplete="current-password"
    //                     onChange={(e) => setData('password', e.target.value)}
    //                 />

    //                 <InputError message={errors.password} className="mt-2" />
    //             </div>

    //             <div className="mt-4 block">
    //                 <label className="flex items-center">
    //                     <Checkbox
    //                         name="remember"
    //                         checked={data.remember}
    //                         onChange={(e) =>
    //                             setData('remember', e.target.checked)
    //                         }
    //                     />
    //                     <span className="ms-2 text-sm text-gray-600">
    //                         Remember me
    //                     </span>
    //                 </label>
    //             </div>

    //             <div className="mt-4 flex items-center justify-end">
    //                 {canResetPassword && (
    //                     <Link
    //                         href={route('password.request')}
    //                         className="rounded-md text-sm text-gray-600 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
    //                     >
    //                         Forgot your password?
    //                     </Link>
    //                 )}

    //                 <PrimaryButton className="ms-4" disabled={processing}>
    //                     Log in
    //                 </PrimaryButton>
    //             </div>
    //         </form>
    //     </GuestLayout>
    // );
}
