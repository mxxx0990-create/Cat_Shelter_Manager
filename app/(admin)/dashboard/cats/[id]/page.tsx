import { cats } from "@/app/lib/data"
import Link from "next/link"
import { notFound } from "next/navigation"


export default async function CatDetailPage({ params }: { params: { id: string } }) {

    const { id } = await params

    const catId = cats

    const finder = () => {

        const cat = catId.find(f => (
            f.id === id
        ))


        return cat

    }

    const res = finder()
    if (!res) {
        notFound()
    }


    return (
        <>

            <div >
                <h1 className="text-2xl font-bold text-pink-600">Cat Profile: {id}</h1>
                <div className="p-4 border border-pink-100 rounded-2xl bg-pink-50/30 m-1 flex justify-between items-center">
                    <div className="">
                        <p className="text-lg font-semibold text-pink-700">{res?.name}</p>
                        <p className="text-sm "> • {res?.age} years </p>
                        <p className="text-sm "> • {res?.breed}  </p>
                    </div>
                    <span className="px-3 py-1 bg-white text-pink-500 rounded-full text-md font-bold shadow-sm  ">{res?.status}</span>
                </div>
                <div className=" flex justify-center">
                <Link
                    href="/dashboard/cats"
                    className="mt-4 rounded-md bg-pink-500 px-4 py-2 text-sm text-white transition-colors hover:bg-pink-400">
                    Go Back
                </Link>
                </div>

            </div>

        </>
    )

}