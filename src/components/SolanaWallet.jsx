import { useState } from "react";
import { mnemonicToSeed } from "bip39";
import { derivePath } from "ed25519-hd-key";
import { Keypair } from "@solana/web3.js";
import nacl from "tweetnacl";
import axios from "axios";

export default function SolanaWallet({ mnemonic }) {
  const [index, setindex] = useState(0);
  const [accounts, setaccounts] = useState([]);

  return (
    <div>
      <button
        onClick={async () => {
          const seed = await mnemonicToSeed(mnemonic);
          const path = `m/44'/501'/${index}'/0'`;
          const derivedseed = derivePath(path, seed).key;
          const secret = nacl.sign.keyPair.fromSeed(derivedseed).secretKey;
          const keypair = Keypair.fromSecretKey(secret);
          const response = await axios.post(
            "https://solana-mainnet.g.alchemy.com/v2/VuTdXaS-4EjKynfofTyEi",
            {
              jsonrpc: "2.0",
              id: 1,
              method: "getBalance",
              params: [keypair.publicKey.toBase58()],
            },
          );
          const balance = response.data.result.value / 1e9;
          setindex((prev) => prev + 1);
          setaccounts((prev) => [...prev, [keypair.publicKey.toBase58(), balance]]);
        }}
      >
        Add Wallets
      </button>
      {accounts.map((p) => (
        <div>
          {p[0]} bal - {p[1].toFixed(9)}
        </div>
      ))}
    </div>
  );
}
