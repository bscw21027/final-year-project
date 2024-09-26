import CategoryContent from '@/components/CategoriesPage/CategoryContent';
import CategoriesBreadcrumbs from '@/components/CategoriesPage/ui/CategoriesBreadcrumbs';
import CategoryHeroImage from '@/components/CategoriesPage/ui/CategoryHeroImage';

const CategoryPage = () => {
    return (
        <div className='space-y-6 mt-2 mb-12'>
            <CategoriesBreadcrumbs />
            <CategoryHeroImage />
            <CategoryContent />
        </div>
    );
};

export default CategoryPage;