export {}

// Create a type for the roles
export type Roles = 'customer' | 'seller'

declare global {
  interface CustomJwtSessionClaims {
    metadata: {
      role?: Roles
    }
  }
}