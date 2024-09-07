import Image from 'next/image'

export default function HeroImage() {
    return (
        <div className="bg-[#EEEEEE] text-primary aspect-square rounded-xl flex flex-col justify-between p-6">
            <div className="flex items-start space-x-[-10px] mb-4">
              <div className="w-8 h-8 bg-white rounded-full border border-gray-300"></div>
              <div className="w-8 h-8 bg-stone-500 rounded-full border border-gray-300"></div>
              <div className="w-8 h-8 bg-orange-500 rounded-full border border-gray-300"></div>
            </div>
            <div className='flex justify-center'>
                <Image
                    src="/carousel/trending/c.png"
                    alt="Hero Image"
                    width={300}
                    height={300}
                    className="rounded-xl"
                />
            </div>
            <div className='flex items-center justify-between w-full mt-10'>
                <div className='leading-tight'>
                    <div className='text-md font-semibold'><span>Nike Air Jordan 3</span></div>
                    <div className='text-sm text-zinc-600'><span>Sneakers for men</span></div>
                </div>
                <div>
                    <button className='bg-primary rounded-full text-zinc-100 px-5 py-3 text-sm'>
                        Add to Cart <span className='text-stone-400 ps-1'>$49.00</span>
                    </button>
                </div>
            </div>
        </div>
    )
}