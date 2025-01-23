const { PrismaClient } = require('@prisma/client');
const fs = require('fs').promises;

const prisma = new PrismaClient();

async function main() {

    // Example data for brands
    const brands = [
        {
            name: 'Fittted',
            profilePicUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJFjX0cEAmW5d1RkllAQ9ek08ptwNhsuRUDQ&s',
            coverPhotoUrl: 'https://scontent.fisb7-1.fna.fbcdn.net/v/t39.30808-6/448089992_858754969623956_8124868082450744897_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=sEuXzgUCA18Q7kNvgFyW9_P&_nc_zt=23&_nc_ht=scontent.fisb7-1.fna&_nc_gid=ATbvjof0rSbBejQxia7oObR&oh=00_AYDDzF1jttQ-a-DMnafws4OMSMmFl7bq4q8-BCBmxQeAew&oe=678246CF',
        },
        {
            name: 'Nike',
            profilePicUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6NBYcpeDOdLTlpPJEYPFI79VXakDA4yKtBw&s',
            coverPhotoUrl: 'https://addcovers.com/covers/h8aliawi6lwhcs.jpg',
        },
        {
            name: 'Motorola',
            profilePicUrl: 'https://1000logos.net/wp-content/uploads/2017/04/Motorola-Logo.png',
            coverPhotoUrl: 'https://www.flashfly.net/wp/wp-content/uploads/2020/04/super-wallpaper.jpg',
        },
        {
            name: 'Samsung',
            profilePicUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAslkG6VrCaCnPPuenMXe-AzDrAXIhHuq6_Q&s',
            coverPhotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Samsung_logo_wordmark.svg/2560px-Samsung_logo_wordmark.svg.png',
        },
        {
            name: 'Apple',
            profilePicUrl: 'https://1000logos.net/wp-content/uploads/2017/02/Apple-Logosu.png',
            coverPhotoUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwRenJuS4GB1Pov8e7sYjrjJyUJsBoqbg4nw&s',
        },
        {
            name: 'Ikea',
            profilePicUrl: 'https://logowik.com/content/uploads/images/527_ikea.jpg',
            coverPhotoUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDXGKliwNyZgMR_6Tm1f4pqtBzIkBx7-tJgw&s',
        },
        {
            name: 'Rare Beauty',
            profilePicUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaouRfW7m922qvrYpFpHFishay9Ht_4iGTBg&s',
            coverPhotoUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_xb-ZFqu0XYd0HzegfQqPj-YAz8WzdmIBXA&s',
        },
        {
            name: 'Sephora',
            profilePicUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHjvYavojkSXssQVjm-5VK05ci9I0KIh9RHg&s',
            coverPhotoUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPMNjW8hw90t5Gkqf_KuM97TcOLW_SOdtB7w&s',
        },
        {
            name: 'H&M',
            profilePicUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5wZ2Z7nUoJ5z6Y2j3yj4mY4JZ7E3cHfZ5Ow&s',
            coverPhotoUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5wZ2Z7nUoJ5z6Y2j3yj4mY4JZ7E3cHfZ5Ow&s',
        }

    ];

    // Delete all existing brands
    await prisma.brand.deleteMany();

    // Add new brands
    for (const brand of brands) {
        const createdBrand = await prisma.brand.create({
            data: brand,
        });
        console.log(`Added brand: ${createdBrand.name}`);
    }
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });