export interface User {
  authenticated: boolean
  emailAddress: string
  firstName: string
  id: number
  lastName: string
  password: null
  roles: Array<'SYS_ADMIN'>
  status: 'Active'
}
