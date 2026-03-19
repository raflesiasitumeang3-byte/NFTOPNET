export default function Home() {
  const handleMint = () => {
    alert("Mint starting 🚀");
  };

  return (
    <main style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Vibe NFT Mint 🚀</h1>
      <p>Mint your vibe NFT on OPNet</p>

      <button
        onClick={handleMint}
        style={{
          padding: "10px 20px",
          marginTop: "20px",
          background: "black",
          color: "white",
          borderRadius: "10px",
        }}
      >
        Mint NFT
      </button>
    </main>
  );
}
