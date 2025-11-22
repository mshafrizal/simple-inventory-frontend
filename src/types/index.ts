export interface User {
    id: number
    username: string
    email: string
    role: string
    is_active: boolean
}

export interface Product {
    id: number
    name: string
    sku: string
    barcode: string
    description: string
    quantity: number
    min_quantity: number
    price: number
    location_id?: number
    location?: Location
    is_low_stock: boolean
    created_at: string
    updated_at: string
}

export interface Location {
    id: number
    name: string
    code: string
    description: string
    building: string
    floor: string
    aisle: string
    shelf: string
    full_path: string
    is_active: boolean
    created_at: string
    updated_at: string
}

export interface InventoryTransaction {
    id: number
    product_id: number
    product?: Product
    type: 'IN' | 'OUT' | 'ADJUST' | 'TRANSFER'
    quantity: number
    from_location_id?: number
    from_location?: Location
    to_location_id?: number
    to_location?: Location
    user_id: number
    notes: string
    created_at: string
}

export interface AuthResponse {
    token: string
    expires_at: string
    user: User
}

export interface ApiError {
    error: string
    message?: string
}
