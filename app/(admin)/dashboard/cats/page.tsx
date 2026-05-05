export const dynamic = 'force-dynamic';
import Search from "@/app/ui/search";
import Link from "next/link";
import { cats } from "@/app/lib/data";
import { deletCat } from "@/app/lib/actions";



export default async function Cats({ searchParams }: { searchParams?: { query?: string } }) {

    // Искуственный пауза
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Короче searchParams это не просто имя и его объязательно нужно ожидать через await внутри какойто перемене
    // и только потом можно достать query
    const params = await searchParams
    const query = params?.query || ''



    // так как запроси user да дри query меистад ай хами сабаб хамира мекобем
    const filtred = cats.filter((f) => {
        return f.name.toLocaleLowerCase().includes(query.toLowerCase())
    })

    return (
        <>
            <h1 className="text-2xl font-bold text-pink-600 mb-6">Our Beautiful Cats 🐾</h1>

            {/* Поискавикмон */}
            <Search />


            {
                filtred.map(cat => {

                    const catDelet = deletCat.bind(null, cat.id)

                    return (
                        <Link href={`/dashboard/cats/${cat.id}`} key={cat.id} className="p-4 border border-pink-100 rounded-2xl bg-pink-50/30 m-1 flex justify-between items-center">
                            <div className="">
                                <p className="text-lg font-semibold text-pink-700">{cat.name}</p>
                                <p className="text-sm "> • {cat.age} years </p>
                            </div>
                            <span className="px-3 py-1 bg-white text-pink-500 rounded-full text-md font-bold shadow-sm  ">{cat.status}</span>
                           
                        </Link>
                    )
                })
            }

        </>
    )
}