import CategoryContent from '@/components/CategoriesPage/CategoryContent';
import CategoryHeroImage from '@/components/CategoriesPage/ui/CategoryHeroImage';


const CategoryPage = () => {
    return (
        <div className='space-y-6 mt-2 mb-12'>
            <CategoryHeroImage />
            <CategoryContent />
        </div>
    );
};

export default CategoryPage;