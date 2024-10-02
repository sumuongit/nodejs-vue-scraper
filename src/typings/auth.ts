export interface Auth {
  jwt: string
  id: number
  roles: string[]
  status: string
  organizations: string[]
}
