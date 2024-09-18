import Image from "next/image"

export default function Categories() {    
    return (
        <div className="mt-14 mb-14">
            <div className="mb-4 font-semibold text-2xl"><span>Popular Categories</span></div>
            <div className="grid grid-cols-4 space-x-4">
                <div className="col-span-2 grid grid-cols-3 bg-[#EEEEEE] hover:bg-[#DDDDDD] hover:cursor-pointer px-6 pt-5 rounded-xl">
                    <div className="col-span-1">
                        <div className="flex flex-col leading-tight">
                            <div><span className="font-semibold text-lg">Shoes</span></div>
                            <div><span className="text-zinc-500 text-md">25k Items</span></div>
                        </div>
                    </div>
                    <div className="col-span-2 pt-6">
                        <div className="flex justify-end w-full">
                            <Image src="/categories/shoes.png" alt="Clothes" width={450} height={300} />
                        </div>
                    </div>
                </div>          
                <div className="bg-[#EEEEEE] hover:bg-[#DDDDDD] hover:cursor-pointer ps-5 pt-4 rounded-xl">
                    <div className="flex flex-col leading-tight">
                        <div><span className="font-semibold text-lg">Electronics</span></div>
                        <div><span className="text-zinc-500 text-md">15k Items</span></div>
                    </div>
                    <div className="flex justify-end w-full">
                        <Image src="/categories/laptopcut.png" alt="Electronics" width={160} height={100} />
                    </div>
                </div>
                <div className="bg-[#EEEEEE] hover:bg-[#DDDDDD] hover:cursor-pointer px-5 pt-4 rounded-xl">
                    <div className="flex flex-col leading-tight">
                        <div><span className="font-semibold text-lg">Sports</span></div>
                        <div><span className="text-zinc-500 text-md">10k Items</span></div>
                    </div>
                    <div className="flex justify-end w-full">
                        <Image src="/categories/badmintoncut.png" alt="Sports" width={190} height={200} />
                    </div>
                </div>       
            </div>
            <div className="grid grid-cols-4 space-x-4 my-4">         
                <div className="bg-[#EEEEEE] hover:bg-[#DDDDDD] hover:cursor-pointer px-5 pt-4 rounded-xl">
                    <div className="flex flex-col leading-tight">
                        <div><span className="font-semibold text-lg">Clothes</span></div>
                        <div><span className="text-zinc-500 text-md">9k Items</span></div>
                    </div>
                    <div className="flex justify-end w-full pt-4">
                        <Image src="/categories/clothes.png" alt="car" width={240} height={100} />
                    </div>
                </div>
                <div className="bg-[#EEEEEE] hover:bg-[#DDDDDD] hover:cursor-pointer ps-5 pe-4 pt-4 rounded-xl">
                    <div className="flex flex-col leading-tight">
                        <div><span className="font-semibold text-lg">Beauty</span></div>
                        <div><span className="text-zinc-500 text-md">32k Items</span></div>
                    </div>
                    <div className="flex justify-end w-full pt-6">
                        <Image src="/categories/beauty.png" alt="Sports" width={200} height={200} />
                    </div>
                </div>       
                <div className="col-span-2 grid grid-cols-5 bg-[#EEEEEE] hover:bg-[#DDDDDD] hover:cursor-pointer px-6 pt-5 rounded-xl">
                    <div className="col-span-1">
                        <div className="flex flex-col leading-tight">
                            <div><span className="font-semibold text-lg">Furniture</span></div>
                            <div><span className="text-zinc-500 text-md">12k Items</span></div>
                        </div>
                    </div>
                    <div className="col-span-4 py-6">
                        <div className="flex justify-end w-full pt-2">
                            <Image src="/categories/furniture.png" alt="furniture" width={700} height={500} />
                        </div>
                    </div>
                </div> 
            </div>
        </div>
    )
}