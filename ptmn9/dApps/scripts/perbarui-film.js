import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();
  const kontrak = await ethers.getContractAt(
    "Hipelem",
    "0x5FbDB2315678afecb367f032d93F642f64180aa3"
  );

  // 1) Ubah genre film ID #1
  const tx1 = await kontrak.perbaruiFilm(
    1,
    "mr bean",
    "Asep Herlambang",
    124,
    "Kisah orang lucu yang selalu membuat orang tertawa.",
    2 // indeks genre baru
  );
  await tx1.wait();

  // 2) Hapus film duplikat (ID #2)
  const tx2 = await kontrak.hapusFilm(2);
  await tx2.wait();

  console.log("Selesai.");
}

main().catch((e) => { console.error(e); process.exitCode = 1; });