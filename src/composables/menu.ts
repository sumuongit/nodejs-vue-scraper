import type {
  AeslMainMenu,
  AeslMainMenuChildItem,
  AeslMainMenuParentItem
} from '@/components/menus/AeslMainMenu.vue'
import type { Menu, MenuParentItem, MenuSubItem } from '@/typings/menu'
import { ref } from 'vue'

function serializeMenu(menu: Menu): Menu
function serializeMenu(menu: MenuSubItem[]): MenuSubItem[]
function serializeMenu(menu: Menu | MenuSubItem[]) {
  return menu.filter((item) => item.showInMenu).sort((a, b) => a.displayOrder - b.displayOrder)
}

function mapMenuItem(menuItem: MenuParentItem): AeslMainMenuParentItem
function mapMenuItem(menuItem: MenuSubItem): AeslMainMenuChildItem
function mapMenuItem(menuItem: MenuParentItem | MenuSubItem) {
  const item = {
    id: menuItem.id,
    name: menuItem.name,
    uri: menuItem.uri,
    moduleType: menuItem.moduleType
  }
  if (menuItem.moduleType === 'PARENT') {
    return {
      ...item,
      icon: menuItem.icon,
      children: serializeMenu(menuItem.children).map((item) => mapMenuItem(item))
    } as AeslMainMenuParentItem
  } else {
    return item as AeslMainMenuChildItem
  }
}

function convertToAeslMainMenu(menu: Menu) {
  return menu.map((item) => mapMenuItem(item))
}

function findAndGetItemInAeslMainMenu(
  menu: AeslMainMenu | AeslMainMenu[0]['children'],
  itemUri: string
): AeslMainMenuParentItem | AeslMainMenuChildItem | undefined {
  let result: AeslMainMenuParentItem | AeslMainMenuChildItem | undefined
  menu.every((item) => {
    result =
      item.uri === itemUri
        ? item
        : item.moduleType === 'PARENT'
          ? findAndGetItemInAeslMainMenu(item.children, itemUri)
          : undefined

    if (result) return false
    else return true
  })

  return result
}

export function useMenu() {
  const menu: Menu = [
    // {
    //   name: 'Tables',
    //   id: 1,
    //   children: [],
    //   displayOrder: 1,
    //   showInMenu: true,
    //   moduleType: 'PARENT',
    //   uri: '/',
    //   icon: 'mdi-view-grid-outline'
    // },
    // {
    //   name: 'Cards',
    //   id: 1,
    //   children: [],
    //   displayOrder: 1,
    //   showInMenu: true,
    //   moduleType: 'PARENT',
    //   uri: '/cards',
    //   icon: 'mdi-card-bulleted'
    // },
    // {
    //   name: 'Dialogs',
    //   id: 1,
    //   children: [],
    //   displayOrder: 1,
    //   showInMenu: true,
    //   moduleType: 'PARENT',
    //   uri: '/dialogs',
    //   icon: 'mdi-card-multiple-outline'
    // },
    // {
    //   name: 'Form Fields',
    //   id: 1,
    //   children: [],
    //   displayOrder: 1,
    //   showInMenu: true,
    //   moduleType: 'PARENT',
    //   uri: '/form-fields',
    //   icon: 'mdi-form-select'
    // },
    // {
    //   name: 'Control Panel',
    //   id: 2,
    //   children: [
    //     {
    //       name: 'Weight Setup',
    //       id: 5,
    //       displayOrder: 1,
    //       showInMenu: true,
    //       moduleType: 'CHILD',
    //       uri: '/weight-setup',
    //       parentModuleAccess: {
    //         name: 'Control Panel',
    //         id: 2
    //       }
    //     },
    //     {
    //       name: 'DMS Module Settings',
    //       id: 4,
    //       displayOrder: 1,
    //       showInMenu: true,
    //       moduleType: 'CHILD',
    //       uri: '/module-settings',
    //       parentModuleAccess: {
    //         name: 'Control Panel',
    //         id: 2
    //       }
    //     }
    //   ],
    //   displayOrder: 1,
    //   showInMenu: true,
    //   moduleType: 'PARENT',
    //   icon: 'mdi-form-select'
    // },
    // {
    //   name: 'Client DMS',
    //   id: 3,
    //   children: [
    //     {
    //       name: 'Client List',
    //       id: 6,
    //       displayOrder: 1,
    //       showInMenu: true,
    //       moduleType: 'CHILD',
    //       uri: '/client-list',
    //       parentModuleAccess: {
    //         name: 'Client DMS',
    //         id: 3
    //       }
    //     }
    //   ],
    //   displayOrder: 1,
    //   showInMenu: true,
    //   moduleType: 'PARENT',
    //   uri: '/client-dms',
    //   icon: 'mdi-list-box'
    // },
    {      
        name: 'Dashboards',
        id: 1,
        children: [],
        displayOrder: 1,
        showInMenu: true,
        moduleType: 'PARENT',
        uri: '/',
        icon: 'mdi-view-grid-outline'
      },    
      {      
        name: 'Settings',
        id: 1,
        children: [],
        displayOrder: 1,
        showInMenu: true,
        moduleType: 'PARENT',
        uri: '/settings',
        icon: 'mdi-cog-outline'
      }   
  ]

  const mainMenu: AeslMainMenu = convertToAeslMainMenu(menu)

  const activeMenuItem = ref<AeslMainMenuParentItem | AeslMainMenuChildItem>()
  function updateActiveMenuItem(value: string[]) {
    const defaultValue = {
      id: 0,
      icon: 'mdi-cog',
      children: [],
      moduleType: 'PARENT',
      name: '',
      uri: ''
    } as AeslMainMenuParentItem

    if (value.length) {
      // get the last matched value
      const matchedUri = value[value.length - 1] || ''
      // find the matched uri against the main menu
      activeMenuItem.value = findAndGetItemInAeslMainMenu(mainMenu, matchedUri) || defaultValue
    } else {
      activeMenuItem.value = defaultValue
    }
  }

  return {
    mainMenu,
    updateActiveMenuItem,
    activeMenuItem
  }
}
