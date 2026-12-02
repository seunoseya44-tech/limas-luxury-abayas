import { Aside as AsideComponent } from './aside'
import { AsideProvider, useAside } from './aside-context'

type AsideType = typeof AsideComponent & {
  Provider: typeof AsideProvider
}

const Aside = AsideComponent as AsideType
Aside.Provider = AsideProvider

export { useAside }
export default Aside
