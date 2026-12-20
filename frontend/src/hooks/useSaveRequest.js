// "Save" button: creates the request in a collection/folder if it is new, then stores its content.
import { useCallback } from 'react'
import { collectionApi, requestsApi } from '../api'
import { normalizeAuth } from '../services/requestAuth.service'
import { buildSavePayload } from '../services/requestTab.service'
import { useToast } from './useToast'

export function useSaveRequest({ patchTab, refreshCollections, loadStructure }) {
  const toast = useToast()

  return useCallback(async (tab, dest = {}) => {
    const payload = buildSavePayload(tab) 
    const name = dest.name || tab.name
    let { requestId, collectionId, folderId } = tab

    if (!requestId) {
      collectionId = dest.collectionId || (await collectionApi.create({ name: dest.newCollectionName }))._id
      folderId = dest.folderId || null
      const created = folderId
        ? await requestsApi.addToFolder(collectionId, folderId, { name })
        : await requestsApi.add(collectionId, { name })
      requestId = created._id
    }

    await requestsApi.update(collectionId, requestId, { ...payload, name })
    patchTab(tab.id, { requestId, collectionId, folderId, name, dirty: false }, false)

    // Reload the saved request so the Authorization tab shows what the server stored (masked, not plain text).
    try {
      const saved = await requestsApi.get(collectionId, requestId)
      patchTab(tab.id, { auth: normalizeAuth(saved.auth) }, false)
    } catch { /* not critical */ }

    await refreshCollections()
    await loadStructure(collectionId)
    toast('Request saved')
  }, [patchTab, refreshCollections, loadStructure, toast])
}
