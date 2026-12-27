export default function Splitter({ axis, onDrag, onStep, onReset, label }) {
  const isX = axis === 'x'
  const keys = isX ? { ArrowLeft: -16, ArrowRight: 16 } : { ArrowUp: -16, ArrowDown: 16 }

  return (
    <div role="separator" tabIndex={0} aria-label={label} aria-orientation={isX ? 'vertical' : 'horizontal'}
      title="Drag to resize, double-click to reset"
      onPointerDown={(e) => { e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId) }}
      onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) onDrag(e) }}
      onKeyDown={(e) => { if (keys[e.key]) { e.preventDefault(); onStep(keys[e.key]) } }}
      onDoubleClick={onReset}
      className={`shrink-0 touch-none select-none bg-line hover:bg-accent active:bg-accent ${isX ? 'w-1 cursor-col-resize' : 'h-1.5 cursor-row-resize'}`} />
  )
}
