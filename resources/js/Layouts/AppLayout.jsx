import Alert from "@/Components/Alert";
import { usePage } from "@inertiajs/react";
import AuthenticatedLayout from "./AuthenticatedLayout";
import GuestLayout from "./GuestLayout";
export default function AppLayout({ children }) {
    const user = usePage().props.auth.user;
    const errors = usePage().props.errors;
    const message = usePage().props.message;

    return (<>
        {message && (
            <Alert message={message} title="Success" />
        )}

        {errors && Object.keys(errors).length > 0 && (
            <Alert message={Object.values(errors).at(0)} title="Oops We Have Error" icon="error" />
        )}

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