import { listAuthn, queryAuthnItemMetrics } from '@/api/auth'
import { AuthnItem, Metrics } from '@/types/auth'
import { SortableEvent } from 'sortablejs'
import jwtIcon from '@/assets/img/jwt.png'

export type AuthnItemInTable = AuthnItem & {
  metrics?: Metrics
}

export default (): {
  isListLoading: Ref<boolean>
  listLoadFailed: Ref<boolean>
  authnList: Ref<AuthnItemInTable[]>
  tableCom: Ref<Component>
  getAuthnItemBackendForShow: (item: AuthnItemInTable) => string
  getAuthnList: () => Promise<void>
  initTableData: () => Promise<void>
  updateAuthnItemMetrics: (authn: AuthnItem) => Promise<void>
  moveAuthnUp: (index: number) => Promise<void>
  moveAuthnDown: (index: number) => Promise<void>
  moveAuthnToTop: (authn: AuthnItem) => any
  moveAuthnToBottom: (authn: AuthnItem) => any
} => {
  const isListLoading = ref(false)
  const listLoadFailed = ref(false)
  const authnList: Ref<Array<AuthnItemInTable>> = ref([])
  const metricsMap: Ref<Record<string, Metrics>> = ref({})
  const { titleMap } = useAuth()
  const { tl } = useI18nTl('Auth')
  const { operationWarning } = useOperationConfirm()

  /**
   * for disable added type
   */
  const setAddedAuthn = () => {
    const addedAuthn = authnList.value.map((authn) => {
      if (authn.backend === undefined) {
        return `${authn.mechanism}`
      }
      return `${authn.mechanism}_${authn.backend}`
    })
    sessionStorage.setItem('addedAuthn', JSON.stringify(addedAuthn))
  }

  const getAuthnList = async () => {
    isListLoading.value = true
    listLoadFailed.value = false
    try {
      const res: AuthnItem[] = await listAuthn()
      authnList.value = res.map((item) => {
        const ret: AuthnItemInTable = item
        if (ret.mechanism !== 'jwt' && ret.mechanism !== 'cinfo') {
          try {
            ret.img = getImg(`img/${ret.backend}.png`)
          } catch {
            ret.img = ''
          }
        } else if (ret.mechanism === 'cinfo') {
          ret.img = getImg(`img/cinfo.png`)
        } else {
          ret.img = jwtIcon
        }
        ret.metrics = metricsMap.value[ret.id]
        return item
      })
      setAddedAuthn()
      await nextTick()
      initSortable()
    } catch (error) {
      listLoadFailed.value = true
      console.error(error)
    } finally {
      isListLoading.value = false
    }
  }

  const getAuthnItemBackendForShow = (item: AuthnItemInTable): string => {
    let backend = item.backend
    if (item.mechanism === 'jwt') {
      backend = 'jwt'
    }
    if (item.mechanism === 'cinfo') {
      backend = 'cinfo'
    }
    return titleMap[backend]
  }

  const initTableData = async () => {
    metricsMap.value = {}
    await getAuthnList()
    if (listLoadFailed.value) return
    try {
      await Promise.all(authnList.value.map(updateAuthnItemMetrics))
    } catch (error) {
      console.error(error)
    }
  }

  const updateAuthnItemMetrics = async (authn: AuthnItem) => {
    const metrics = await queryAuthnItemMetrics(authn.id)
    metricsMap.value[authn.id] = metrics
    const target = authnList.value.find((item) => item.id === authn.id)
    if (target) {
      target.metrics = metrics
    }
  }

  const {
    moveAuthnBeforeAnotherAuthn,
    moveAuthnAfterAnotherAuthn,
    moveAuthnToTop: moveAuthnToTopApi,
    moveAuthnToBottom: moveAuthnToBottomApi,
  } = useHandleAuthnItem()

  const clearAuthnList = async () => {
    authnList.value = []
    await nextTick()
  }

  const confirmOrderChange = () => operationWarning(tl('confirmOrderChange'))

  const requestMoveAuthnToTop = async (row: AuthnItem) => {
    try {
      await moveAuthnToTopApi(row)
    } catch (error) {
      // empty the array first when an error occurs, otherwise the view will not be updated
      authnList.value = []
    } finally {
      getAuthnList()
    }
  }
  const requestMoveAuthnToBottom = async (row: AuthnItem) => {
    try {
      await moveAuthnToBottomApi(row)
    } catch (error) {
      // empty the array first when an error occurs, otherwise the view will not be updated
      authnList.value = []
    } finally {
      getAuthnList()
    }
  }

  const moveAuthnUp = async (index: number) => {
    try {
      await confirmOrderChange()
      await handleDragEvent(index - 1, index, authnList.value)
    } catch (error) {
      // canceled
    }
  }
  const moveAuthnDown = async (index: number) => {
    try {
      await confirmOrderChange()
      await handleDragEvent(index + 1, index, authnList.value)
    } catch (error) {
      // canceled
    }
  }
  const moveAuthnToTop = async (row: AuthnItem) => {
    try {
      await confirmOrderChange()
      await requestMoveAuthnToTop(row)
    } catch (error) {
      // canceled
    }
  }
  const moveAuthnToBottom = async (row: AuthnItem) => {
    try {
      await confirmOrderChange()
      await requestMoveAuthnToBottom(row)
    } catch (error) {
      // canceled
    }
  }

  const { handleDragEvent } = useMove(
    {
      moveToBottom: requestMoveAuthnToBottom,
      moveToTop: requestMoveAuthnToTop,
      moveBeforeAnotherTarget: moveAuthnBeforeAnotherAuthn,
      moveAfterAnotherTarget: moveAuthnAfterAnotherAuthn,
    },
    clearAuthnList,
    getAuthnList,
  )

  const handleOrderChanged = async (evt: SortableEvent) => {
    const { newIndex, oldIndex } = evt
    if (newIndex === undefined || oldIndex === undefined) {
      return
    }
    try {
      await confirmOrderChange()
      await handleDragEvent(newIndex, oldIndex, authnList.value)
    } catch (error) {
      await clearAuthnList()
      await getAuthnList()
    }
  }

  const { tableCom, initSortable } = useSortableTable(handleOrderChanged)

  initTableData()

  return {
    isListLoading,
    listLoadFailed,
    authnList,
    tableCom,
    getAuthnItemBackendForShow,
    getAuthnList,
    initTableData,
    updateAuthnItemMetrics,
    moveAuthnUp,
    moveAuthnDown,
    moveAuthnToTop,
    moveAuthnToBottom,
  }
}
