import type { WrapperProps } from '@docusaurus/types'
import { Visits } from '@site/src/domain/visits/Visits'
import ErrorPage from '@theme-original/Error'
import type ErrorType from '@theme/Error'
import React, { useEffect } from 'react'

/** What stands there once a page broke. Docusaurus catches that error, so it is told here. */
const ErrorWrapper = (props: WrapperProps<typeof ErrorType>): React.JSX.Element => {
  useEffect(() => Visits.error(props.error), [props.error])

  return <ErrorPage {...props} />
}

export default ErrorWrapper
