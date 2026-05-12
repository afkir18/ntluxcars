export default function Loading() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-4 border-orange/20 border-t-orange rounded-full animate-spin" />
        <p className="text-gray-text text-sm animate-pulse">Loading...</p>
      </div>
    </div>
  );
}
