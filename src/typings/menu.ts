import type { AeslIconModule } from '@/composables/icons'

export interface MenuItem {
  name: string
  id: number
  displayOrder: number
  showInMenu: boolean
  uri?: string
}
export interface MenuSubItem extends MenuItem {
  moduleType: 'CHILD'
  parentModuleAccess: {
    name: string
    id: number
  }
}
export interface MenuParentItem extends MenuItem {
  children: Array<MenuSubItem>
  moduleType: 'PARENT'
  icon: AeslIconModule
}
export type Menu = Array<MenuParentItem>
