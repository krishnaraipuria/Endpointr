// "Send" button: builds the payload, calls POST /request/execute, stores the response in the tab.
import { useCallback } from 'react'
import { requestApi } from '../api'
import { buildExecutePayload } from '../services/requestTab.service'
import { useToast } from './useToast'

export function useSendRequest({ patchTab, activeEnvironmentId, onSent }) {
  const toast = useToast()

  return useCallback(async (tab) => {
    if (!tab.url.trim()) return toast('Enter a URL first', 'err')

    let payload
    try {
      payload = buildExecutePayload(tab, activeEnvironmentId)
    } catch (error) {
      return patchTab(tab.id, { error: error.message, response: null }, false)
    }

    patchTab(tab.id, { loading: true, error: null }, false)
    try {
      const response = await requestApi.execute(payload)
      // Keep the tests that were actually sent, so results still match if the editor changes later.
      patchTab(tab.id, { loading: false, response: { ...response, sentTests: payload.tests }, error: null }, false)
      onSent?.()
    } catch (error) {
      patchTab(tab.id, { loading: false, response: null, error: error.message }, false)
    }
  }, [patchTab, activeEnvironmentId, onSent, toast])
}
