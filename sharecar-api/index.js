require("dotenv").config();
const express = require("express");
const cors = require("cors");

const StellarSdk = require("@stellar/stellar-sdk");

// Desestructuración correcta
const {
  Keypair,
  Networks,
  TransactionBuilder,
  BASE_FEE,
  Contract,
  rpc
} = StellarSdk;

// Servidor Soroban
const server = new rpc.Server("https://soroban-testnet.stellar.org");

const app = express();
app.use(cors());
app.use(express.json());

// Variables desde .env
const secretKey = process.env.SECRET_KEY;
const contractId = process.env.CONTRACT_ID;

const keypair = Keypair.fromSecret(secretKey);
const publicKey = keypair.publicKey();

// Instancia del contrato
const contract = new Contract(contractId);


// =========================
// 🚗 ENDPOINT: REGISTRAR AUTO
// =========================
app.post("/registrar", async (req, res) => {
  try {
    const { modelo } = req.body;

    const account = await server.getAccount(publicKey);

    const tx = new TransactionBuilder(account, {
      fee: BASE_FEE,
      networkPassphrase: Networks.TESTNET
    })
      .addOperation(
        contract.call("registrar_auto", StellarSdk.nativeToScVal(modelo))
      )
      .setTimeout(30)
      .build();

    // Simular
    const sim = await server.simulateTransaction(tx);
    tx.setSorobanData(sim.result.sorobanData);

    // Firmar
    tx.sign(keypair);

    // Enviar
    const send = await server.sendTransaction(tx);

    res.json({
      success: true,
      hash: send.hash
    });

  } catch (error) {
    res.json({
      error: "Error en blockchain",
      detalle: error.message
    });
  }
});


// =========================
// 📄 ENDPOINT: OBTENER AUTOS
// =========================
app.get("/autos", async (req, res) => {
  try {
    const account = await server.getAccount(publicKey);

    const tx = new TransactionBuilder(account, {
      fee: BASE_FEE,
      networkPassphrase: Networks.TESTNET
    })
      .addOperation(
        contract.call("obtener_autos")
      )
      .setTimeout(30)
      .build();

    const sim = await server.simulateTransaction(tx);

    // 🔥 Convertir ScVal → string
    const autos = sim.result.retval._value.map(item => {
      return Buffer.from(item._value.data).toString("utf-8");
    });

    res.json({
      success: true,
      autos: autos
    });

  } catch (error) {
    res.json({
      error: "Error en blockchain",
      detalle: error.message
    });
  }
});


// =========================
// 🔄 ENDPOINT: RESET
// =========================
app.post("/reset", async (req, res) => {
  try {
    const account = await server.getAccount(publicKey);

    const tx = new TransactionBuilder(account, {
      fee: BASE_FEE,
      networkPassphrase: Networks.TESTNET
    })
      .addOperation(
        contract.call("reset")
      )
      .setTimeout(30)
      .build();

    const sim = await server.simulateTransaction(tx);
    tx.setSorobanData(sim.result.sorobanData);

    tx.sign(keypair);

    const send = await server.sendTransaction(tx);

    res.json({
      success: true,
      hash: send.hash
    });

  } catch (error) {
    res.json({
      error: "Error en blockchain",
      detalle: error.message
    });
  }
});


// =========================
// 🚀 INICIAR SERVIDOR
// =========================
app.listen(3000, () => {
  console.log("🚀 API ShareCar corriendo en http://localhost:3000");
});
