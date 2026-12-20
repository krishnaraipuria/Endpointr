// Collections list + the folders/requests ("structure") of every collection that was expanded.
import { useCallback, useEffect, useState } from 'react'
import { collectionApi, folderApi } from '../api'
import { useToast } from './useToast'

export function useCollections() {
  const toast = useToast()
  const [collections, setCollections] = useState([])
  const [structures, setStructures] = useState({}) 

  const refresh = useCallback(async () => {
    try { setCollections(await collectionApi.getAll()) } catch (e) { toast(e.message, 'err') }
  }, [toast])

  const loadStructure = useCallback(async (collectionId) => {
    try {
      const structure = await folderApi.structure(collectionId)
      setStructures((all) => ({ ...all, [collectionId]: structure }))
    } catch (e) { toast(e.message, 'err') }
  }, [toast])

  useEffect(() => { refresh() }, [refresh])

  return { collections, structures, refresh, loadStructure }
}
