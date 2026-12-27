import { useLocation } from '@docusaurus/router'
import { Visits } from '@site/src/domain/visits/Visits'
import { toolOf } from '@site/src/domain/visits/vocabulary'
import ToolPageLayout from '@theme/ToolPage/ToolPageLayout'
import { type FormEvent, ReactNode } from 'react'

interface Props {
  title?: string
  children: ReactNode
}

const ToolPage = ({ title = '', children }: Props): React.JSX.Element => {
  const { pathname } = useLocation()

  /** Whoever types something uses the tool. A file is not used before it is read. */
  const onInput = ({ target }: FormEvent): void => {
    const tool = toolOf(pathname)
    if (tool && !(target instanceof HTMLInputElement && target.type === 'file'))
      Visits.event('tool', 'used', tool)
  }

  return (
    <ToolPageLayout title={title}>
      <div className="contents" onInput={onInput}>
        {children}
      </div>
    </ToolPageLayout>
  )
}

export default ToolPage
