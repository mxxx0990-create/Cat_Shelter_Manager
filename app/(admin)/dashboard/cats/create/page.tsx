'use client';
import { createCat } from "@/app/lib/actions";
import Link from "next/link";
import { useActionState } from "react";
import type { Cat } from "@/app/lib/data";
import { State } from "@/app/lib/actions";





export default function CreatCat() {

    // мы initialState создадим потому что user нечего не написал и нету никаких ошибок
    // но потом когда user что-то вводить не так мы потом положим в эту объкт ошики { errors, message }
    const initialState: State = { errors: {}, message: null }

    // вот используя useActionState мы будем показыват ошибки
    // formAction это функсия берёть ошибки и положить их в state
    // тоист state это типа место где попадают наши ошибки
    console.log(initialState);
    
    const [state, formAction] = useActionState<State, FormData>(createCat, initialState);

// console.log(state())

    return (

        <>

            <div className="flex justify-center items-center flex-col gap-2">

                <form action={formAction}

                    className="flex items-center justify-center flex-col  rounded-2xl shadow-blue-700">


                    <input
                        type="text"
                        name="name"
                        defaultValue={state.fields?.name}
                        placeholder="Enter cat's name"
                        className="peer block w-2xs rounded-xl p-2 m-2.5 border-2 border-pink-200 hover:border-pink-500 "
                    />
                    {
                        state.errors?.name && state.errors.name.map((error: string) => (
                            <p className="text-red-500 text-sm" key={error}>
                                {error}
                            </p>
                        ))
                    }


                    <input
                        type="number"
                        name="age"
                        placeholder="Enter cat's age"
                        defaultValue={state.fields?.age}
                        className="peer block w-2xs rounded-xl p-2 m-2.5 border-2 border-pink-200  hover:border-pink-500" />

                    {
                        state.errors?.age && state.errors.age.map((error: string) => (
                            <p className="text-red-500 text-sm" key={error}>
                                {error}
                            </p>
                        ))
                    }



                    <input
                        type="text"
                        name="breed"
                        placeholder="Enter cat's breed"
                        defaultValue={state.fields?.breed}
                        className="peer block w-2xs rounded-xl p-2 m-2.5 border-2 border-pink-200  hover:border-pink-500   focus:border-amber-300" />

                    {
                        state.errors?.breed && state.errors.breed.map((error: string) => (
                            <p className="text-red-500 text-sm" key={error}>
                                {error}
                            </p>
                        ))
                    }

                    <div className=" flex flex-col justify-center gap-2 my-2 w-full max-w-xs">
                        <span className="text-gray-600 text-sm ml-2">Select cat's status:</span>
                   
                    {/* Кароче барои статусшам гирифтан мо бояд 3-та  input-radio бигирем но да Intrface-Cat мо тока якта status дорем*/}
                    {/* но бояд 3-сосатянияра через 3-input-radio да як status бтем барои ин мо интавр мекнем  */}
                    {/* харсеи  input-radio номошона(name) status мемонем вале Value-хошона хаму Happy ё Waiting даркорира мемонем*/}

                    <div className="flex flex-wrap justify-center gap-4 p-2 border-2 border-pink-200 rounded-xl mb-2">
                        <label className="flex items-center gap-2 cursor-pointer group">
                            <span className="text-sm group-hover:text-pink-600 transition-colors">Happy</span>
                            <input
                                type="radio"
                                value="Happy"
                                name="status"
                                placeholder="Enter status"
                                className="w-4 h-4 accent-pink-500 cursor-pointer" />

                        </label>

                        <label className="flex items-center gap-2 cursor-pointer group">
                            <span className="text-sm group-hover:text-pink-600 transition-colors">Waiting</span>
                            <input
                                type="radio"
                                value="Waiting"
                                name="status"
                                placeholder="Enter status"
                                className="w-4 h-4 accent-pink-500 cursor-pointer" />
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer group">
                            <span className="text-sm group-hover:text-pink-600 transition-colors">Sick</span>
                            <input
                                type="radio"
                                value="Sick"
                                name="status"
                                placeholder="Enter status"
                                className="w-4 h-4 accent-pink-500 cursor-pointer" />
                        </label>
                        {
                            state.errors?.status && state.errors.status.map((error: string) => (
                                <p className="text-red-500 text-sm" key={error}>
                                    {error}
                                </p>
                            ))
                        }
                    </div>
                    </div>




                    <button type="submit" className="w-48 rounded-full bg-pink-500 hover:bg-pink-400">
                        Save
                    </button>


                </form>

                <Link href="/dashboard/cats"
                    className="w-30 h-12 border-2 border-pink-200 shadow-blue-300 hover:bg-pink-400 rounded-2xl flex justify-center items-center">Go back</Link>
                    
            </div>

        </>
    )
}