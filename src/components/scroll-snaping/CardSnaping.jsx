import React from 'react'

export default function CardSnaping() {
    return (
        <div>
            <div className="container mx-auto flex justify-between h-full py-[0]">
                <div className=" text-3xl h-[500px] sticky top-[200px]">CARDS VERTICAL SCROLL</div>

                <div className="flex flex-col gap-[100px] ">
                    <div className="bg-red-500 w-[1000px] h-[500px] sticky top-[200px]"></div>
                    <div className="bg-blue-500 w-[1000px] h-[500px] sticky top-[200px]"></div>
                    <div className="bg-yellow-500 w-[1000px] h-[500px] sticky top-[200px]"></div>
                    <div className="bg-black-500 w-[1000px] h-[500px] sticky top-[200px]"></div>
                </div>
            </div>

        </div>
    )
}
