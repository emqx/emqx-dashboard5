<template>
  <el-container class="layout">
    <el-header>
      <!-- :title="!isNotFound ? $t(`components.${firstPath}`) : $t('Base.pageNotFound')" -->
      <nav-header @open-quick-panel="openQuickPanel" />
    </el-header>
    <el-container class="main">
      <el-aside class="layout-aside" :class="{ 'is-collapse': leftBarCollapse }">
        <LeftBar />
        <div class="footer-menu" :class="{ 'is-collapse': leftBarCollapse }">
          <div class="footer-menu-item" @click="setLeftBarCollapse(!leftBarCollapse)">
            <i :class="['iconfont', 'icon-fold1']"></i>
            <EMQXVersion v-show="!leftBarCollapse" />
          </div>
        </div>
      </el-aside>
      <el-main class="layout-main" :class="{ 'is-menu-collapse': leftBarCollapse }">
        <div class="main-content">
          <el-scrollbar>
            <div
              v-if="hasSubMenu && showSubMenu"
              class="top-submenu-bar"
              :class="{
                'is-auth': ['/authentication', '/authorization'].includes(topLvRoute.path),
              }"
            >
              <el-menu
                :ellipsis="false"
                :default-active="defaultSubMenu"
                :key="defaultSubMenu"
                mode="horizontal"
                router
                class="top-submenu"
              >
                <template
                  v-for="route in enabledTopLvRouteChildren"
                  :key="topLvRoute.path + '/' + route.path"
                >
                  <el-menu-item
                    v-if="!route.meta?.hideInMenu"
                    :index="topLvRoute.path + '/' + route.path"
                  >
                    {{ $t(`components.${String(route.name)}`) }}
                    <BetaTag v-if="route.name === 'mqtt-streams'" />
                  </el-menu-item>
                </template>
              </el-menu>
              <div id="top-submenu-actions" />
            </div>
            <div :class="{ 'is-full-height': fullHeight }">
              <router-view v-slot="{ Component, route }">
                <KeepAlive>
                  <component v-if="keepAlive" :is="Component" :key="route.fullPath" />
                </KeepAlive>
              </router-view>
              <router-view v-if="!keepAlive" />
            </div>
          </el-scrollbar>
        </div>
      </el-main>
    </el-container>
  </el-container>
  <LicenseTipDialog
    v-model="showLicenseTipDialog"
    :max-sessions="store.state.licenseData.max_sessions"
  />
  <QuickPanel v-model="showQuickPanel" />
</template>

<script lang="ts" setup>
import { loadLicenseInfo } from '@/api/common'
import { getEnabledRouteChildren } from '@/common/featureGate'
import { routes } from '@/router'
import LeftBar from './LeftBar.vue'
import LicenseTipDialog from './LicenseTipDialog.vue'
import NavHeader from './NavHeader.vue'
import QuickPanel from './QuickPanel.vue'

defineProps<{ keepAlive?: boolean }>()

const routesNeedCollapseMenu = ['flow-create', 'flow-detail']
const routesNeedFullHeight = ['flow', ...routesNeedCollapseMenu]

const store = useStore()
const route = useRoute()

const showLicenseTipDialog = ref(false)
const isEvaluationLicense = computed(() => store.getters.isEvaluationLicense)

const leftBarCollapse = computed(() => store.state.leftBarCollapse)
const narrowScreen = window.matchMedia('(max-width: 991px)')
const setLeftBarCollapse = (collapse: boolean) => {
  if (narrowScreen.matches) {
    store.commit('SET_LEFT_BAR_COLLAPSE', collapse)
  } else {
    store.dispatch('SET_LEFT_BAR_COLLAPSE', collapse)
  }
}

// Keep the desktop preference when temporarily collapsing the menu on small screens.
const syncLeftBar = () => {
  store.commit('SET_LEFT_BAR_COLLAPSE', narrowScreen.matches ? true : undefined)
}
syncLeftBar()
narrowScreen.addEventListener('change', syncLeftBar)
onUnmounted(() => narrowScreen.removeEventListener('change', syncLeftBar))

const topLvRoute: any = computed(() => {
  const { path } = route
  const topLvRoute = routes.find((v) => {
    const rootPath = `/${path.split('/')[1]}`
    return v.path !== '/' && rootPath === v.path
  })
  return topLvRoute || {}
})
const enabledTopLvRouteChildren = computed(() =>
  getEnabledRouteChildren(topLvRoute.value, store.state.featureGate),
)
const defaultSubMenu = computed(() => {
  const { path } = route
  const pathItem = path.split('/')
  if (pathItem.length > 2) {
    return `${topLvRoute.value.path}/${pathItem[2]}`
  }
  return path
})
const hasSubMenu = computed(() => {
  const { meta } = topLvRoute.value
  return meta && meta.subMenu && enabledTopLvRouteChildren.value.length > 0
})
const showSubMenu = computed(() => {
  if (route.meta.hideSubMenu) return false
  const { meta } = topLvRoute.value
  const showSubMenuInFirstLevel = meta.showSubMenuInFirstLevel || false
  if (showSubMenuInFirstLevel) {
    const level = route.path.match(/\//g)?.length
    return level && level <= 2
  }
  return true
})

const initLicense = async () => {
  try {
    const res = await loadLicenseInfo()
    await store.commit('SET_LICENSE_DATA', res)
  } catch (error) {
    //
  }
}

const isNamespaceUser = computed(() => store.getters.isNamespaceUser)
const tryOpenLicenseDialog = () => {
  showLicenseTipDialog.value =
    (isEvaluationLicense.value ||
      store.state.licenseData.expiry ||
      store.getters.isCommunityLicense) &&
    !isNamespaceUser.value
}

onMounted(async () => {
  await initLicense()
  tryOpenLicenseDialog()
})

initLicense()

const fullHeight = computed(() => {
  const { name } = route
  return name && routesNeedFullHeight.includes(name as string)
})
const firstPath = ref('')
const isNotFound = ref(false)
const setHeaderTitle = () => {
  const { path } = route || []
  const _firstPath = path.split('/')[1]
  firstPath.value = _firstPath
  isNotFound.value = route.matched?.[1]?.name === 'not-found'
}

onBeforeRouteUpdate((to) => {
  if (
    to &&
    to.name &&
    routesNeedCollapseMenu.includes(to.name.toString()) &&
    !leftBarCollapse.value
  ) {
    setLeftBarCollapse(true)
  }
})

const showQuickPanel = ref(false)

const openQuickPanel = () => (showQuickPanel.value = true)

const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'k' && (e.ctrlKey || e.metaKey)) {
    e.preventDefault()
    openQuickPanel()
  }
}
const bindKeyupListener = () => document.addEventListener('keydown', handleKeyDown)
const unbindKeyupListener = () => document.removeEventListener('keydown', handleKeyDown)

onUnmounted(unbindKeyupListener)

watch(route, () => {
  setHeaderTitle()
})
setHeaderTitle()
bindKeyupListener()
</script>

<style lang="scss" scoped>
.layout {
  height: 100vh;
}
.layout-aside {
  width: var(--menu-normal-width);
  &.is-collapse {
    width: var(--menu-collapse-width);
  }
}
.el-aside {
  position: fixed;
  top: var(--el-header-height);
  left: 0;
  bottom: 0;
  height: calc(100vh - var(--el-header-height));
  transition: all 0.3s;
  z-index: 100;
  overflow-x: hidden;
  background-color: var(--color-bg);
  border-right: 1px solid var(--color-border-card);
  .footer-menu {
    cursor: pointer;
    z-index: 100;
    position: fixed;
    box-sizing: border-box;
    bottom: 0;
    width: calc(var(--menu-normal-width) - 1px);
    height: calc(var(--left-menu-footer-height));
    background-color: var(--color-bg);
    border-top: 1px solid var(--color-border-card);
    transition: all 0.3s;
    &.is-collapse {
      width: calc(var(--menu-collapse-width) - 1px);
    }
    .footer-menu-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 100%;
      padding: 0 16px;
      .iconfont {
        flex-shrink: 0;
        width: 32px;
        height: 32px;
        font-size: 20px;
        color: var(--color-menu-text-normal);
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 4px;
        transition: background-color 0.3s;
        &:hover {
          color: var(--color-menu-text-active);
          background-color: var(--color-bg-table-hd);
        }
      }
    }
  }
}

.layout-main {
  padding-left: var(--menu-normal-width);
  &.is-menu-collapse {
    padding-left: var(--menu-collapse-width);
  }
}
.el-main {
  transition: all 0.3s;
  background-color: var(--color-bg);
  .main-content {
    position: relative;
    height: 100%;
    overflow: hidden;
  }
}

.el-header {
  box-sizing: border-box;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--el-header-height);
  padding: 0;
  z-index: 101;
  border-bottom: 1px solid var(--color-border-card);
  transition: all 0.3s;
  background-color: var(--color-bg);
}

.main {
  padding-top: var(--el-header-height);
}

.top-submenu-bar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  margin: 24px 24px 32px;
  box-shadow: inset 0 -3px var(--color-bg-table-hd);

  &.is-auth {
    margin-bottom: 16px;
  }
}

.top-submenu.el-menu--horizontal {
  margin-bottom: 0;
  padding-bottom: 3px;
  border-bottom: 0;

  @media (max-width: 991px) {
    overflow-x: auto;
    overflow-y: hidden;
  }
}

#top-submenu-actions:not(:empty) {
  display: flex;
  align-items: center;
  padding-inline-start: 16px;
}

.top-submenu-bar:has(#top-submenu-actions:not(:empty)) .top-submenu {
  overflow-x: auto;
  scrollbar-width: none;
}

.is-full-height {
  height: calc(100vh - var(--el-header-height));
}
</style>
