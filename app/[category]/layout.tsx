import CategoriesBreadcrumbs from "@/components/CategoriesPage/ui/CategoriesBreadcrumbs";

export default function CategoryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
        <CategoriesBreadcrumbs />
        {children}
    </>
  );
}