import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();
  const kontrak = await ethers.getContractAt(
    "Hipelem",
    "0x5FbDB2315678afecb367f032d93F642f64180aa3"
  );

  const tx = await kontrak.tambahFilm(
    "Laskar Pelangi",
    "Riri Riza",
    124,
    "Kisah sepuluh anak di Belitung yang berjuang untuk sekolah.",
    1 // indeks genre di enum Genre
  );
  await tx.wait();
  console.log("Film ditambahkan. Total:", (await kontrak.totalFilm()).toString());
}

main().catch((e) => { console.error(e); process.exitCode = 1; });