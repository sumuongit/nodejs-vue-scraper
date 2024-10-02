import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vuetify from 'vite-plugin-vuetify'
import Icons from 'unplugin-icons/vite'
import { FileSystemIconLoader } from 'unplugin-icons/loaders'
import path from 'node:path'
import fs from 'node:fs/promises'
import { CustomIconLoader } from 'unplugin-icons/dist/types.js'

const iconsPath = path.resolve('./src/assets/icons')

async function mapIconsWithFileSystemLoader(variant: 'light' | 'regular' | 'filled') {
  const icons: Record<string, CustomIconLoader> = {}
  try {
    const iconGroups = await fs.readdir(path.resolve(iconsPath, variant))
    iconGroups.forEach((iconGroup) => {
      icons[`aes-${variant}-${iconGroup}`] = FileSystemIconLoader(
        path.resolve(iconsPath, variant, iconGroup)
      )
    })
  } catch (e) {
    console.log(e)
  }
  return icons
}

// populate icons
console.log('------------------')
console.log('Loading light icons')
const aesLightIcons = await mapIconsWithFileSystemLoader('light')
console.log('Loading regular icons')
const aesRegularIcons = await mapIconsWithFileSystemLoader('regular')
console.log('Loading filled icons')
const aesFilledIcons = await mapIconsWithFileSystemLoader('filled')
console.log('------------------')

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vuetify({
      styles: {
        configFile: 'src/assets/settings.scss'
      }
    }),
    Icons({
      compiler: 'vue3',
      customCollections: {
        ...aesLightIcons,
        ...aesRegularIcons,
        ...aesFilledIcons
      }
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
