import Link from "next/link";


export default function NotFound() {


    return (

        <>

            <main className="flex justify-center items-center h-full flex-col  gap-2">
                
                    <h2 className="text-xl font-semibold">404 Not Found</h2>
                    <p>Could not find the requested Cat. </p>
                    <Link
                        href="/dashboard/cats"
                        className="mt-4 rounded-md bg-pink-500 px-4 py-2 text-sm text-white transition-colors hover:bg-pink-400">
                        Go Back
                    </Link>
                

            </main>

        </>
    )
}