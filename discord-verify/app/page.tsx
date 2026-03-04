export default function Home() {
  const clientId = process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID;
  const redirectUri = process.env.NEXT_PUBLIC_DISCORD_REDIRECT_URI;

  const oauthUrl = `https://discord.com/api/oauth2/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri!)}&response_type=code&scope=identify%20email%20connections%20guilds%20guilds.join`;

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-white font-mono">
      <div className="text-[180px] mb-8">✅</div>
      <h1 className="text-9xl font-black tracking-tighter mb-4">VERIFIED</h1>
      <p className="text-2xl text-zinc-400 mb-12">You are now verified.</p>

      <a
        href={oauthUrl}
        className="px-16 py-6 bg-[#5865F2] hover:bg-[#4752C4] text-white text-2xl font-bold rounded-xl transition shadow-2xl"
      >
        Authorize with Discord
      </a>

      <p className="mt-10 text-zinc-600">Redirecting back to Discord after verification.</p>
    </div>
  );
}