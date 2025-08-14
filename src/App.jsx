import "./App.css";
import { generateMnemonic } from "bip39";
import { useState } from "react";

import SolanaWallet from "./components/SolanaWallet";
import EtheriumWallet from "./components/EtheriumWaller";
export default function App() {
  const [mnemonic, setmnemonic] = useState("");
  return (
    <>
      <input value={mnemonic} />
      <button
        onClick={async () => {
          const mn = await generateMnemonic();
          setmnemonic(mn);
        }}
      >
        {" "}
        create mnemonic
      </button>

      <br />
      <h3>Solana wallet</h3>
      <SolanaWallet mnemonic={mnemonic} />
      <h3>Etherium wallet</h3>
      <EtheriumWallet mnemonic={mnemonic} />
    </>
  );
}
