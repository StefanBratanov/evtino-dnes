import { useShopping } from '../App.jsx'

export default function ChainBadge({ chain, name }) {
  const { chainName } = useShopping()
  return <span className={`chain chain-${chain}`}>{chainName(chain, name)}</span>
}
