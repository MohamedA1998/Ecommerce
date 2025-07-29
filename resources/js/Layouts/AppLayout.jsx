import { usePage } from "@inertiajs/react";
import AuthenticatedLayout from "./AuthenticatedLayout";
import GuestLayout from "./GuestLayout";
export default function AppLayout({ children }) {
    const user = usePage().props.auth.user;


    return (<>
        {/* <Alert message="This is an alert message" title="Custom Title" /> */}
        {user ? (
            <AuthenticatedLayout>
                {children}
            </AuthenticatedLayout>
        ) : (
            <GuestLayout>
                {children}
            </GuestLayout>
        )}
    </>);
}