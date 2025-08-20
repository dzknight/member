import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-50">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          메인 페이지
        </h1>
      </div>
      <div className="flex flex-col items-center space-y-4">
        <Link href="/signup" className="px-6 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors">
          회원가입
        </Link>
        <Link href="/members" className="px-6 py-2 text-white bg-green-600 rounded-md hover:bg-green-700 transition-colors">
          회원 목록
        </Link>
      </div>
    </main>
  );
}
