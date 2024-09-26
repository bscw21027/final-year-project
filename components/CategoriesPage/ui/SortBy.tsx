import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

type SortByProps = {
    onSortChange: (sortOption: string) => void;
};

const SortBy: React.FC<SortByProps> = ({ onSortChange }) => {
    const handleSortChange = (value: string) => {
        onSortChange(value);
    };

    return (
        <div className="flex justify-end items-center space-x-2">
            <Select onValueChange={handleSortChange}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Featured" />
                </SelectTrigger>
                <SelectContent>
                    {/* <SelectItem value="price-asc">Featured</SelectItem> */}
                    <SelectItem value="price-asc">Price: Low to High</SelectItem>
                    <SelectItem value="price-desc">Price: High to Low</SelectItem>
                    <SelectItem value="name-asc">Name: A to Z</SelectItem>
                    <SelectItem value="name-desc">Name: Z to A</SelectItem>
                </SelectContent>
            </Select>
        </div>
    );
};

export default SortBy;
