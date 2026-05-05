import { cats } from "@/app/lib/data";


export default function Loading() {

    const skeletons = Array(cats.length).fill(0);

    return (
        <>
            <div className="animate-pulse">

                {/* Склети Our Beautiful Cats 🐾 */}
                <div className="h-8 w-48 bg-pink-200 rounded-lg mb-6"></div>

                {/* Склети поискавик */}
                <div className="h-12 w-full bg-pink-100 rounded-xl mb-4"></div>


               {skeletons.map((_, index) => (
                <div key={index} className="p-4 border border-pink-100 rounded-2xl bg-pink-50/30 m-1 flex justify-between items-center">
                    <div className="space-y-2">
                        {/* Имитируем имя кота */}
                        <div className="h-5 w-32 bg-pink-200 rounded"></div>
                        {/* Имитируем возраст */}
                        <div className="h-4 w-20 bg-pink-100 rounded"></div>
                    </div>
                    {/* Имитируем статус-бабл */}
                    <div className="h-8 w-20 bg-white rounded-full border border-pink-100"></div>
                </div>
            ))}
            </div>



        </>
    )
}