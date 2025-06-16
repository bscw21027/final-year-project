import { getBrands } from '@/actions/getBrands';
import { prisma } from '@/lib/prisma';
import { getCancellationRequests } from '@/actions/getCancellationRequests';

export default async function NumberCards() {
    const brands = await getBrands();
    const products = await prisma.product.count();
    const cancellations = (await getCancellationRequests()).length;

    return (
        <div className="flex flex-row gap-6 mb-10 w-full">
            {/* Brands Card */}
            <div className="flex-1 min-w-[180px] max-w-[280px] bg-white border border-gray-200 shadow-lg rounded-2xl transition-all hover:shadow-xl flex flex-col overflow-hidden">
                <div className="h-1 w-full bg-blue-500" />
                <div className="p-4 flex flex-col items-start flex-1">
                    <div className="text-gray-900 text-sm font-semibold mb-2">Brands</div>
                    <div className="text-2xl font-bold text-blue-700">{brands.length}</div>
                    <div className="text-xs text-gray-500 mt-1">Total Brands</div>
                </div>
            </div>
            {/* Products Card */}
            <div className="flex-1 min-w-[180px] max-w-[280px] bg-white border border-gray-200 shadow-lg rounded-2xl transition-all hover:shadow-xl flex flex-col overflow-hidden">
                <div className="h-1 w-full bg-green-500" />
                <div className="p-4 flex flex-col items-start flex-1">
                    <div className="text-gray-900 text-sm font-semibold mb-2">Products</div>
                    <div className="text-2xl font-bold text-green-700">{products}</div>
                    <div className="text-xs text-gray-500 mt-1">Total Products</div>
                </div>
            </div>
            {/* Approve Cancellations Card */}
            <div className="flex-1 min-w-[180px] max-w-[280px] bg-white border border-gray-200 shadow-lg rounded-2xl transition-all hover:shadow-xl flex flex-col overflow-hidden">
                <div className="h-1 w-full bg-yellow-500" />
                <div className="p-4 flex flex-col items-start flex-1">
                    <div className="text-gray-900 text-sm font-semibold mb-2">Approve Cancellations</div>
                    <div className="text-2xl font-bold text-yellow-600">{cancellations}</div>
                    <div className="text-xs text-gray-500 mt-1">Pending Requests</div>
                </div>
            </div>
        </div>
    );
}