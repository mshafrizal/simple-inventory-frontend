import { Button } from '@/components/ui/button'
import ScanBarcode from '@/components/ui/scan-barcode'
import { NavLink } from 'react-router'

export default function MainMenuPage() {
    const Menus = [
        {
            label: 'Products',
            link: '/dashboard/products',
        },
        {
            label: 'Inventories',
            link: '/dashboard/inventories',
        },
        {
            label: 'Locations',
            link: '/dashboard/locations',
        },
    ]
    return (
        <main className="mx-auto max-w-md">
            <h1>Select Menu</h1>
            <div className="grid grid-cols-3 gap-4">
                {Menus.map((menu) => (
                    <NavLink
                        key={menu.link}
                        to={menu.link}
                        className={
                            'flex h-30 items-center justify-center shadow-md hover:shadow-lg'
                        }
                    >
                        {menu.label}
                    </NavLink>
                ))}
            </div>
            <ScanBarcode />
            <div className="mt-10 grid grid-cols-4">
                <NavLink to={'/dashboard'}>Home</NavLink>
                <NavLink to={'/dashboard/settings'}>Settings</NavLink>
                <NavLink to={'/profile'}>Profile</NavLink>
                <Button>Scan</Button>
            </div>
        </main>
    )
}
