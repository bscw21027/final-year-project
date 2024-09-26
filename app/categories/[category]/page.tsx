import CategoryContent from '@/components/CategoriesPage/CategoryContent';
import CategoriesBreadcrumbs from '@/components/CategoriesPage/ui/CategoriesBreadcrumbs';

const CategoryPage = () => {
    return (
        <div className='space-y-6 mt-2 mb-12'>
            <CategoriesBreadcrumbs />
            <CategoryContent />
        </div>
    );
};

export default CategoryPage;