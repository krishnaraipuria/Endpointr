// The main app screen. This file only wires pieces together:
//   hooks     -> state (tabs, collections, environments)
//   actions   -> send / save / open
//   layout    -> TopBar | SideRail | side panel | request + response | StatusBar
import { useState } from 'react'
import { collectionApi, requestsApi } from '../api'
import CollectionsPanel from '../components/collections/CollectionsPanel'
import CookiesView from '../components/cookies/CookiesView'
import EnvironmentsView from '../components/environments/EnvironmentsView'
import HistoryPanel from '../components/history/HistoryPanel'
import ExportModal from '../components/modals/ExportModal'
import ImportModal from '../components/modals/ImportModal'
import SaveRequestModal from '../components/modals/SaveRequestModal'
import { PromptModal } from '../components/common/PromptModal'
import RequestBuilder from '../components/request/RequestBuilder'
import ResponsePanel from '../components/response/ResponsePanel'
import RequestTabsBar from '../components/workspace/RequestTabsBar'
import Splitter from '../components/common/Splitter'
import SideRail from '../components/workspace/SideRail'
import StatusBar from '../components/workspace/StatusBar'
import TopBar from '../components/workspace/TopBar'
import { WORKSPACE_SECTIONS as SECTIONS } from '../constants/app.constants'
import { EnvironmentProvider } from '../context/EnvironmentContext'
import { useCollections } from '../hooks/useCollections'
import { useEnvironments } from '../hooks/useEnvironments'
import { MIN, usePaneSizes } from '../hooks/usePaneSizes'
import { useHealthCheck } from '../hooks/useHealthCheck'
import { useRequestTabs } from '../hooks/useRequestTabs'
import { useSaveRequest } from '../hooks/useSaveRequest'
import { useSendRequest } from '../hooks/useSendRequest'
import { useToast } from '../hooks/useToast'
import { applyRevealedAuth } from '../services/requestAuth.service'
import { createTab, tabFromHistory, tabFromSavedRequest } from '../services/requestTab.service'

function Workspace() {
  const toast = useToast()
  const online = useHealthCheck()
  const { activeId: activeEnvironmentId, refresh: refreshEnvironments } = useEnvironments()
  const { collections, structures, refresh: refreshCollections, loadStructure } = useCollections()
  const { tabs, active, setActiveId, patchTab, addTab, closeTab, findByRequestId, patchByRequestId } = useRequestTabs()

  const [section, setSection] = useState(SECTIONS.collections)
  const [historyVersion, setHistoryVersion] = useState(0)
  const [modal, setModal] = useState(null) 
  const panes = usePaneSizes()

  const sendRequest = useSendRequest({ patchTab, activeEnvironmentId, onSent: () => setHistoryVersion((v) => v + 1) })
  const saveRequest = useSaveRequest({ patchTab, refreshCollections, loadStructure })

  const showsRequests = section === SECTIONS.collections || section === SECTIONS.history
  const showRequests = () => { if (!showsRequests) setSection(SECTIONS.collections) }

  const openNewTab = () => { addTab(createTab()); showRequests() }

  // The folder-structure endpoint returns raw (encrypted) auth, so we always fetch the masked request.
  const openSavedRequest = async (request) => {
    showRequests()
    const open = findByRequestId(request._id)
    if (open) return setActiveId(open.id)
    try {
      addTab(tabFromSavedRequest(await requestsApi.get(request.collectionId, request._id)))
    } catch (e) { toast(e.message, 'err') }
  }

  const openHistoryEntry = (entry) => addTab(tabFromHistory(entry))


  const handleSend = () => sendRequest(active)

  const handleSave = async () => {
    if (!active.url.trim() && !active.requestId) return toast('Add a URL before saving', 'err')
    if (!active.requestId) return setModal({ kind: 'save' }) 
    try { await saveRequest(active) } catch (e) { toast(e.message, 'err') }
  }


  const handleRevealAuth = async () => {
    try {
      const saved = await requestsApi.revealAuth(active.collectionId, active.requestId)
      patchTab(active.id, { auth: applyRevealedAuth(active.auth, saved) }, false)
    } catch (e) { toast(e.message, 'err') }
  }

  return (
    <div className="flex h-full flex-col bg-bg text-ink">
      <TopBar onNewRequest={openNewTab} onImport={() => setModal({ kind: 'import' })} />

      <div className="flex min-h-0 flex-1">
        <SideRail section={section} onChange={setSection} />

        {showsRequests && (
          <aside ref={panes.sideRef} style={{ width: panes.sizes.side }} className="max-w-[50vw] shrink-0 bg-panel/60">
            {section === SECTIONS.collections ? (
              <CollectionsPanel
                collections={collections} structures={structures} loadStructure={loadStructure} refresh={refreshCollections}
                activeRequestId={active?.requestId} onOpenRequest={openSavedRequest}
                onNewCollection={() => setModal({ kind: 'collection' })} onImport={() => setModal({ kind: 'import' })}
                onExport={(collection) => setModal({ kind: 'export', collection })}
                onRequestRemoved={(id) => patchByRequestId(id, { requestId: null, collectionId: null, dirty: true })}
                onRequestRenamed={(id, name) => patchByRequestId(id, { name })} />
            ) : (
              <HistoryPanel refreshKey={historyVersion} onOpen={openHistoryEntry} />
            )}
          </aside>
        )}
        {showsRequests && (
          <Splitter axis="x" label="Resize sidebar" onDrag={panes.dragSide} onStep={panes.stepSide} onReset={panes.resetSide} />
        )}

        <main className="flex min-w-0 flex-1 flex-col">
          {section === SECTIONS.environments && <EnvironmentsView />}
          {section === SECTIONS.cookies && <CookiesView />}
          {showsRequests && (
            <>
              <RequestTabsBar tabs={tabs} activeId={active.id} onSelect={setActiveId} onClose={closeTab} onAdd={openNewTab} />
              <div ref={panes.splitRef} className="flex min-h-0 flex-1 flex-col overflow-hidden">
                <div className="overflow-hidden" style={{ flex: panes.sizes.top ? `0 1 ${panes.sizes.top}px` : '1 1 0', minHeight: MIN.request }}>
                  <RequestBuilder key={active.id} tab={active} onChange={(patch) => patchTab(active.id, patch)}
                    onSend={handleSend} onSave={handleSave} onRevealAuth={handleRevealAuth} />
                </div>
                <Splitter axis="y" label="Resize response" onDrag={panes.dragTop} onStep={panes.stepTop} onReset={panes.resetTop} />
                <div className="flex-[1_1_0]" style={{ minHeight: MIN.response }}><ResponsePanel key={active.id} tab={active} /></div>
              </div>
            </>
          )}
        </main>
      </div>

      <StatusBar online={online} onOpenCookies={() => setSection(SECTIONS.cookies)} />

      {modal?.kind === 'save' && (
        <SaveRequestModal tab={active} collections={collections} structures={structures} loadStructure={loadStructure}
          onClose={() => setModal(null)} onSave={(destination) => saveRequest(active, destination)} />
      )}
      {modal?.kind === 'import' && (
        <ImportModal onClose={() => setModal(null)} onImported={async () => { await refreshCollections(); await refreshEnvironments() }} />
      )}
      {modal?.kind === 'export' && <ExportModal collection={modal.collection} onClose={() => setModal(null)} />}
      {modal?.kind === 'collection' && (
        <PromptModal title="New collection" label="Collection name" initial="New Collection" confirm="Create" onClose={() => setModal(null)}
          onSubmit={async (name) => {
            try { await collectionApi.create({ name }); await refreshCollections() } catch (e) { toast(e.message, 'err'); throw e }
          }} />
      )}
    </div>
  )
}

export default function WorkspacePage() {
  return (
    <EnvironmentProvider>
      <Workspace />
    </EnvironmentProvider>
  )
}
