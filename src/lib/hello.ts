import { ethers } from 'ethers'
import { HELLO_ADDRESS, SEPOLIA_CHAIN_ID_HEX } from './constants'

// 메타마스크에서 체인 전환(없으면 에러 throw)
export async function ensureSepolia() {
  const eth = (window as any).ethereum
  if (!eth) throw new Error('MetaMask 필요')
  try {
    await eth.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: SEPOLIA_CHAIN_ID_HEX }],
    })
  } catch (e: any) {
    throw e
  }
}

function getSigner() {
  const eth = (window as any).ethereum
  if (!eth) throw new Error('MetaMask 필요')
  const provider = new ethers.BrowserProvider(eth)
  return provider.getSigner()
}

const ABI = [
  'function studentId() view returns (string)',
  'function studentName() view returns (string)',
  'function greeting() view returns (string)',
  'function setGreeting(string msg_)',
]

export async function readAll() {
  await ensureSepolia()
  const signer = await getSigner()
  const c = new ethers.Contract(HELLO_ADDRESS, ABI, signer)
  const [sid, sname, greet] = await Promise.all([
    c.studentId(),
    c.studentName(),
    c.greeting(),
  ])
  const addr = await (await signer).getAddress()
  return { sid, sname, greet, addr }
}

export async function setGreeting(msg: string) {
  await ensureSepolia()
  const signer = await getSigner()
  const c = new ethers.Contract(HELLO_ADDRESS, ABI, signer)
  const tx = await c.setGreeting(msg)
  await tx.wait()
  return tx.hash
}
