import { useState } from "react";
import { mnemonicToSeed } from "bip39";
import { Wallet, HDNodeWallet } from "ethers";
import axios from "axios";

export default function EtheriumWallet({ mnemonic }) {
  const [index, setindex] = useState(0);
  const [accounts, setaccounts] = useState([]);

  return (
    <div>
      <button
        onClick={async () => {
          const seed = await mnemonicToSeed(mnemonic);
          const path = `m/44'/60'/0'/0/${index}`;
          const hdnode = HDNodeWallet.fromSeed(seed);
          const child = hdnode.derivePath(path);
          const privatekey = child.privateKey;
          const wallet = new Wallet(privatekey);
          const response = await axios.post(
            "https://eth-mainnet.g.alchemy.com/v2/VuTdXaS-4EjKynfofTyEi",
            {
              jsonrpc: "2.0",
              id: 1,
              method: "eth_getBalance",
              params: [wallet.address, "latest"],
            },
          );
          const hexbalance = response.data.result;

          const balanceEth = Number(BigInt(hexbalance)) / 1e18;
          let arr = [wallet.address, balanceEth];
          setindex((prev) => prev + 1);
          setaccounts((prev) => [...prev, arr]);
        }}
      >
        Add Wallet
      </button>
      {accounts.map((p) => (
        <div>
          Eth - {p[0]} bal - {p[1].toFixed(18)}
        </div>
      ))}
    </div>
  );
}
