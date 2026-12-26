import type { WrapperProps } from '@docusaurus/types'
import { Visits } from '@site/src/domain/visits/Visits'
import Loading from '@theme-original/Loading'
import type LoadingType from '@theme/Loading'
import React, { useEffect } from 'react'

/** What stands there while a page loads. When that fails Docusaurus says so here alone. */
const LoadingWrapper = (props: WrapperProps<typeof LoadingType>): React.JSX.Element => {
  useEffect(() => {
    if (props.error) Visits.error(props.error)
  }, [props.error])

  return <Loading {...props} />
}

export default LoadingWrapper
