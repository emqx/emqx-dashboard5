export default (visible: Ref<boolean>, hasChanges: () => boolean, isBusy?: () => boolean) => {
  const { t } = useI18n()
  const { operationWarning } = useOperationConfirm()

  const beforeClose = async (done: () => void) => {
    if (isBusy?.()) {
      return
    }
    if (hasChanges()) {
      try {
        await operationWarning(t('Base.unloadTip'), {
          confirmButtonText: t('Base.discardChanges'),
          closeOnClickModal: false,
        })
      } catch (reason) {
        if (reason === 'cancel' || reason === 'close') {
          return
        }
        throw reason
      }
    }
    done()
  }

  const cancel = () =>
    beforeClose(() => {
      visible.value = false
    })

  return { beforeClose, cancel }
}
